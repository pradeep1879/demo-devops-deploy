import { WebSocketServer } from "ws";
import { client } from "@repo/db/client"

const wss = new WebSocketServer({
    port: 3002
});

wss.on("connection", async (socket) => {
  try {
    const user = await client.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random().toString()
        }
    })
    socket.send("hi there you are connected to the server")
  } catch (error) {
    console.error(error=error)
  }
    
})