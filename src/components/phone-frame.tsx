export function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="device">
      <div className="device-bezel">
        <img src={src} alt={alt} width={674} height={1460} />
      </div>
    </figure>
  );
}
