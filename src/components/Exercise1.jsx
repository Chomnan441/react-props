
function Link(props) {
    return (
      <a href={props.href}>
        {props.text}
      </a>
    );
  }
  
  
  function Exercise1() {
    return (
      <div>
        <Link href="https://www.google.com" text="Go to Google.com" />
        <Link href="https://www.techupth.com" text="Go to Techupth.com" />
        <Link href="https://www.facebook.com" text="Go to Facebook.com" />
      </div>
    );
  }
  
  export default Exercise1;