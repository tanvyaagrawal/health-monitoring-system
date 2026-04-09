import socketio
import time
import random

sio = socketio.Client()

HOST = "http://localhost:5000"   # http, not ws

def sendData(timestamp='', sensorValues={}):
    return {
        "deviceId": "IOT_DEVICE_2",
        "type": "IOT_DEVICE",
        "sensorData": {
            "deviceId": "IOT_DEVICE_2",
            "sensorType": "IOT_DEVICE",
            "timestamp": timestamp,
            "sensorValues": sensorValues,
        },
    }

@sio.event
def connect():
    print("Connected!")

    while True:
        # Dummy temperature values
        amb_temp = round(random.uniform(20, 35), 2)
        body_temp = round(random.uniform(36, 39), 2)

        sensorValues = {
            "amb_temp": amb_temp,
            "body_temp": body_temp,
        }

        data = sendData(int(time.time() * 1000), sensorValues)

        #  send data as event
        sio.emit("sensor-data", data)
        print("Sent:", data)

        time.sleep(1)

@sio.event
def message(data):
    print("Received:", data)

@sio.event
def disconnect():
    print("Disconnected")

try:
    print(f"Connecting to Server at {HOST}...")
    sio.connect(HOST)
    sio.wait()
except Exception as e:
    print(e)
    print("Retrying in 10 seconds...")
    time.sleep(10)