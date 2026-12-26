using System.Net;
using System.Net.Sockets;
using Resonance;
using Resonance.Adapters.Tcp;

// Ask the OS for a free port on the loopback interface.
using var listener = new TcpListener(IPAddress.Loopback, 0);
listener.Start();
int port = ((IPEndPoint)listener.LocalEndpoint).Port;

using var client = new ResonanceTransporter(new TcpAdapter("127.0.0.1", port));
var connecting = client.ConnectAsync();
var socket = await listener.AcceptTcpClientAsync();
using var server = new ResonanceTransporter(new TcpAdapter(socket));
server.RegisterRequestHandler<Ping, Pong>(p => new Pong(p.Id));

await Task.WhenAll(connecting, server.ConnectAsync());
var reply = await client.SendRequestAsync<Ping, Pong>(
    new Ping(7), new ResonanceRequestConfig { Timeout = TimeSpan.FromSeconds(5) });
Console.WriteLine($"Pong {reply.Id}"); // Pong 7

public record Ping(int Id);
public record Pong(int Id);
