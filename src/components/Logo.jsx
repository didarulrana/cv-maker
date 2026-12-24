// The SohojCV lockup from public/brand. `dark` is the version for dark backgrounds.
export default function Logo({ dark }) {
  return (
    <img
      className="logo"
      src={`${import.meta.env.BASE_URL}brand/logo${dark ? '-dark' : ''}.svg`}
      alt="SohojCV"
      width="143"
      height="38"
    />
  );
}
