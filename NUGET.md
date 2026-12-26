# Resonance – C# messaging, RPC and IPC for .NET

Resonance is an open-source C# communication library for .NET 9. Send typed requests, stream responses or call remote methods (RPC) over TCP and UDP. For inter-process communication (IPC) on one machine, use named pipes or shared memory.

[Documentation](https://royben.github.io/Resonance/) · [TCP client and server](https://royben.github.io/Resonance/tcp-client-server/) · [Named pipes](https://royben.github.io/Resonance/named-pipes/) · [RPC](https://royben.github.io/Resonance/rpc/) · [All packages](https://royben.github.io/Resonance/packages/)

## Try a request and response

In a .NET 9 console project, install the core package and replace `Program.cs` with the example below. Both endpoints run in memory, so you can try it without opening a network port.

```sh
dotnet add package Resonance
```

```csharp
using Resonance;
using Resonance.Adapters.InMemory;

using var client = new ResonanceTransporter(new InMemoryAdapter("demo"));
using var server = new ResonanceTransporter(new InMemoryAdapter("demo"));

server.RegisterRequestHandler<Add, Sum>(q => new Sum(q.A + q.B));

await server.ConnectAsync();
await client.ConnectAsync();

var reply = await client.SendRequestAsync<Add, Sum>(new Add(19, 23));
Console.WriteLine(reply.Value); // 42

public record Add(int A, int B);
public record Sum(int Value);
```

Run `dotnet run`. The client sends two numbers and prints the server’s reply, `42`. [See the complete setup](https://royben.github.io/Resonance/getting-started/).

Use the default JSON configuration only with trusted peers.

## Choose a package

Install an extension with `dotnet add package <package-name>`. Each package links to its guide.

| Package | What it does |
| --- | --- |
| [Resonance](https://royben.github.io/Resonance/getting-started/) | Typed requests, replies, message streams and RPC for C# and .NET. Includes TCP, UDP, named pipes, shared memory and in-memory adapters. |
| [Resonance.SignalR](https://royben.github.io/Resonance/signalr/) | Connect Resonance clients and services through ASP.NET Core SignalR hubs. Route typed C# messages by service ID. |
| [Resonance.WebRTC](https://royben.github.io/Resonance/webrtc/) | Build peer-to-peer WebRTC data channels in C# with Resonance. Use a separate signaling transporter to negotiate connections. |
| [Resonance.Bluetooth](https://royben.github.io/Resonance/bluetooth/) | Discover Bluetooth devices and connect C# clients and servers with the Resonance Bluetooth adapter. Includes support for serial port profile communication. |
| [Resonance.USB](https://royben.github.io/Resonance/usb-serial/) | Exchange typed messages over USB serial ports in .NET. Configure the port and baud rate with the Resonance transporter builder. |
| [Resonance.Protobuf](https://royben.github.io/Resonance/serialization/) | Encode and decode Resonance messages using Protocol Buffers in .NET. Configure message type headers for shared C# contracts. |
| [Resonance.MessagePack](https://royben.github.io/Resonance/serialization/) | Serialize typed Resonance messages with the MessagePack binary format for C# and .NET applications. |
| [Resonance.LZ4](https://royben.github.io/Resonance/serialization/) | Add LZ4 compression to Resonance transporters in C# and .NET without changing the underlying transport adapter. |

The transporter handles requests and matches replies. An adapter connects the endpoints, and the encoder and decoder convert messages to and from bytes. You can change the transport while keeping the same message contracts.

[Source code](https://github.com/royben/Resonance) · [Report an issue](https://github.com/royben/Resonance/issues) · [MIT license](https://github.com/royben/Resonance/blob/main/LICENSE)
