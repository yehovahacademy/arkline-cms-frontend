/** The Arkline mark (round logo) with the ARKLINE wordmark. */
export default function ArklineLogo({ compact = false }) {
  return (
    <span className="arkline-logo">
      <img src="/images/website/logo-large.png" alt="" />
      {!compact && <span>ARKLINE</span>}
    </span>
  );
}
