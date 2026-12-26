using Resonance;
using Resonance.Compressors;
using Resonance.MessagePack.Transcoding.MessagePack;
using Resonance.Protobuf.Transcoding.Protobuf;

public static class Formats
{
    public static IResonanceTransporter Packed(string channel) =>
        ResonanceTransporter.Builder.Create()
            .WithInMemoryAdapter().WithAddress(channel)
            .WithMessagePackTranscoding()
            .Build();

    public static IResonanceTransporter Proto(string channel) =>
        ResonanceTransporter.Builder.Create()
            .WithInMemoryAdapter().WithAddress(channel)
            .WithProtobufTranscoding()
            .WithMessageTypeHeaderMethod(MessageTypeHeaderMethod.FullName)
            .Build();

    public static IResonanceTransporter Compressed(string channel) =>
        ResonanceTransporter.Builder.Create()
            .WithInMemoryAdapter().WithAddress(channel)
            .WithJsonTranscoding().NoKeepAlive().NoEncryption()
            .WithLZ4Compression()
            .Build();
}
