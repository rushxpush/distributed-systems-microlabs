import http from 'http'

const serverUrl = 'http://localhost:3000'

function callServer() {
  return new Promise((resolve, reject) => {
    const req = http.get(serverUrl, res => {
      let data = "";

      res.on("data", chunk => {
        data += chunk;
      });

      res.on("close", () => {
        if (res.statusCode === 200) {
          resolve(data);
        }
        else {
          reject(new Error("Server error."))
        }
      });
    })

    req.on("error", reject);
  });
}

const response = await callServer();
console.log(response)

export {callServer}