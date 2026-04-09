import socketio
import time
import random
import json

sio = socketio.Client()

HOST = "http://localhost:5000"   

def sendData(timestamp='', sensorValues={}):
    return {
        "deviceId": "IOT_DEVICE_1",
        "type": "IOT_DEVICE",
        "sensorData": {
            "deviceId": "IOT_DEVICE_1",
            "sensorType": "IOT_DEVICE",
            "timestamp": timestamp,
            "sensorValues": sensorValues,
        },
    }

@sio.event
def connect():
    print("Connected!")

    while True:
        bpm = random.randint(60, 100)
        spo2 = random.randint(95, 100)

        sensorValues = {
            "bpm": bpm,
            "spo2": spo2,
        }

        data = sendData(int(time.time() * 1000), sensorValues)

        sio.emit("sensor-data", data)   #  event name matters!
        print("Sent:", data)

        time.sleep(1)

@sio.event
def message(data):
    print("Received:", data)

@sio.event
def disconnect():
    print("Disconnected")

try:
    sio.connect(HOST)
    sio.wait()
except Exception as e:
    print(e)