using Resonance;
using Resonance.Adapters.WebRTC;

public static class Peer
{
    public static IResonanceTransporter Create(
        IResonanceTransporter signaling, WebRTCAdapterRole role, string iceUrl)
    {
        return ResonanceTransporter.Builder.Create()
            .WithWebRTCAdapter()
            .WithSignalingTransporter(signaling)
            .WithRole(role)
            .WithIceServer(iceUrl)
            .WithJsonTranscoding()
            .Build();
    }
}
