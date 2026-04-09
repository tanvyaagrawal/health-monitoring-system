import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import DataChartAmbTemp from "./DataChartAmbTemp";
import DataChartBodyTemp from "./DataChartBodyTemp";
import DataChartSpO2 from "./DataChartSpO2";
import DataChartHR from "./DataChartHR";
import "./Sensor.css";
import classNames from "classnames";
import config from "../../config/config.json";

//  Connect to backend (Socket.IO)
const socket = io("http://localhost:5000"); // change if needed

const Sensor = ({ sensorConfig }) => {
  const [deviceStatus, setDeviceStatus] = useState("Offline");
  const [indicatorClass, setIndicatorClass] = useState(
    classNames("indicator", "offline")
  );
  const [sensorLastUpdated, setSensorLastUpdated] = useState("NA");

  const [sensorValues, setSensorValues] = useState({
    amb_temp: "NA",
    body_temp: "NA",
    spo2: "NA",
    bpm: "NA",
  });

  const [timestamp, setTimestamp] = useState(null);

  //  Receive data from Socket.IO
  useEffect(() => {
    socket.on("sensor-data", (incoming) => {
      const data = incoming?.sensorData || {};

      if (
        data.sensorType &&
        config.DEVICE_IDS.map((e) => e.toLowerCase()).includes(
          (data.deviceId || "").toLowerCase()
        )
      ) {
        setDeviceStatus("Online");
        setIndicatorClass(classNames("indicator", "online"));

        if (data.timestamp) {
          setTimestamp(data.timestamp);

          setSensorLastUpdated(
            `${new Date(data.timestamp).toDateString()} at ${new Date(
              data.timestamp
            )
              .toLocaleTimeString("en-IN")
              .replace("am", "AM")
              .replace("pm", "PM")}`
          );
        }

        setSensorValues((prev) => ({
          amb_temp: data.sensorValues?.amb_temp ?? prev.amb_temp,
          body_temp: data.sensorValues?.body_temp ?? prev.body_temp,
          spo2: data.sensorValues?.spo2 ?? prev.spo2,
          bpm: data.sensorValues?.bpm ?? prev.bpm,
        }));
      }
    });

    return () => {
      socket.off("sensor-data");
    };
  }, []);

  //  Auto OFFLINE if no data for 2 sec
  useEffect(() => {
    const interval = setInterval(() => {
      if (timestamp && Date.now() - timestamp > 2000) {
        setDeviceStatus("Offline");
        setIndicatorClass(classNames("indicator", "offline"));

        setSensorValues((prev) => ({
          ...prev,
          amb_temp: "NA",
          body_temp: "NA",
        }));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [timestamp]);

  return (
    <div className="sensor-container">
      <div className="sensor-text">
        <div className="sensor-text-heading">
          <h2>{sensorConfig.details.id}</h2>
        </div>

        <div className="details-container">
          {/* Patient Details */}
          <div className="patient-metadata-container">
            <h3>Patient Details</h3>
            <div className="patient-metadata">
              <p>{sensorConfig.details.name}</p>
              <p>{sensorConfig.details.dob}</p>
              <p>{sensorConfig.details.age}</p>
              <p>{sensorConfig.details.gender}</p>
              <p>{sensorConfig.details.comorbidity}</p>
            </div>
          </div>

          {/* Sensor Details */}
          <div className="sensor-details-container">
            <h3>Sensor Details</h3>
            <div className="sensor-details">
              <p>
                Device Status: {deviceStatus}
                <span className={indicatorClass}></span>
              </p>
              <p>Ambient Temperature: {sensorValues.amb_temp}</p>
              <p>Body Temperature: {sensorValues.body_temp}</p>
              <p>SpO2: {sensorValues.spo2}</p>
              <p>Heart Rate: {sensorValues.bpm}</p>
              <p>Sensor Last Updated: {sensorLastUpdated}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="sensor-chart">
        <DataChartAmbTemp
          config={sensorConfig.ambTempChart}
          timestamp={timestamp}
          sensorValue={
            sensorValues.amb_temp !== "NA"
              ? sensorValues.amb_temp
              : null
          }
        />

        <DataChartBodyTemp
          config={sensorConfig.bodyTempChart}
          timestamp={timestamp}
          sensorValue={
            sensorValues.body_temp !== "NA"
              ? sensorValues.body_temp
              : null
          }
        />

        <DataChartSpO2
          config={sensorConfig.spo2Chart}
          timestamp={timestamp}
          sensorValue={
            sensorValues.spo2 !== "NA" ? sensorValues.spo2 : null
          }
        />

        <DataChartHR
          config={sensorConfig.hrChart}
          timestamp={timestamp}
          sensorValue={
            sensorValues.bpm !== "NA" ? sensorValues.bpm : null
          }
        />
      </div>
    </div>
  );
};

export default Sensor;