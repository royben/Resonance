using Resonance;
using Resonance.SignalR;
using Resonance.Adapters.SignalR;

public static class HubPeer
{
    public static IResonanceTransporter Create<T>(
        string hubUrl, string serviceId, T credentials) =>
        ResonanceTransporter.Builder.Create()
            .WithSignalRAdapter(SignalRMode.Core)
            .WithCredentials(credentials)
            .WithServiceId(serviceId)
            .WithUrl(hubUrl)
            .WithJsonTranscoding()
            .Build();
}
