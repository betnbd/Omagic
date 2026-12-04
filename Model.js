function firstDevice(group) {
  return group && group.devices && group.devices.length ? group.devices[0] : null
}

function deviceLine(device) {
  if (!device) return "Not connected"
  var battery = device.battery
  return (device.link || "Connected") + (battery === null || battery === undefined ? "" : " · " + battery + "%")
}

function heroStatus(snapshot) {
  var labels = []
  if (snapshot.keyboard && snapshot.keyboard.present) labels.push("Keyboard")
  if (snapshot.trackpad && snapshot.trackpad.present) labels.push("Trackpad")
  if (snapshot.mouse && snapshot.mouse.present) labels.push("Mouse")
  return labels.length ? labels.join(" + ") : "No devices"
}
