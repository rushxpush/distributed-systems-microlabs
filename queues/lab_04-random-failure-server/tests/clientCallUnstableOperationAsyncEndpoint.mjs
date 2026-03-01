import http from 'http'

const serverUrl = 'http://localhost:3000';
const endpoint = 'unstable-operation-async'

function clientCallUnstableOperationAsyncEndpoint() {

  return new Promise((resolve, reject) => {
    let data = "";
    const req = http.get(`${serverUrl}/${endpoint}`, res => {

      res.on("data", chunk => {
        data += chunk;
      })

      res.on("close", () => {
        if (res.statusCode === 200) {
          resolve(data);
        }
        else {
          reject(new Error("Server Error."));
        }
      })

    });

    req.on("error", reject);
  });
}

export { clientCallUnstableOperationAsyncEndpoint };