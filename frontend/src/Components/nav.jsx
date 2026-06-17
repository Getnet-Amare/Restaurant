import "./style/navbar.css";

function Navbar() {
  return (
    <>
      <div className="container">
        <div className="drop">
          <span>
            Home &nbsp;
            <img src="/arrowdrop.png" className="arrow" />
          </span>
          <div className="content">
            <a href="drop1">one</a>
            <a href="drop1">two</a>
            <a href="drop1">three</a>
            <a href="drop1">four</a>
            <a href="drop1">five</a>
          </div>
        </div>

        <div className="drop">
          <span>
            Menu &nbsp;
            <img src="/arrowdrop.png" className="arrow" />
          </span>
          <div className="content">
            <a title="Menu" href="Menu">
              MenuAll
            </a>{" "}
            <a href="Menu1">Menu1</a>
            <a href="Menu2">Menu2</a>
            <a href="Menu3">Menu3</a>
            <a href="drop1">five</a>
          </div>
        </div>

        <div className="drop">
          <span>
            About &nbsp;
            <img src="/arrowdrop.png" className="arrow" />
          </span>
          <div className="content">
            <a title="About Us" href="about">
              About
            </a>
            <a title="contact Adress" href="contact">
              Contact
            </a>
            <a href="drop1">XXXX</a>
            <a href="drop1">XXXX</a>
            <a href="drop1">XXXX</a>
          </div>
        </div>

        {/* xxxxxxxx */}
      </div>

      {/* <div className="container">
        
        <div className="drop">
          <span>
            Hover &nbsp;
            <img src="/arrow.png" className="arrow" />
          </span>
          <div className="content">
            <a href="drop1">SSSS</a>
            <a href="drop1">SSSS</a>
            <a href="drop1">SSSS</a>
            <a href="drop1">SSSS</a>
            <a href="drop1">SSSS</a>
          </div>
        </div>
        <div className="drop">
          <span>
            Drop &nbsp;
            <img src="/arrow.png" className="arrow" />
          </span>
          <div className="content">
            <a href="drop1">one</a>
            <a href="drop1">two</a>
            <a href="drop1">three</a>
            <a href="drop1">four</a>
            <a href="drop1">five</a>
          </div>
        </div>
        <div className="drop">
          <span>
            Home &nbsp;
            <img src="/arrow.png" className="arrow" />
          </span>
          <div className="content">
            <a href="drop1">one</a>
            <a href="drop1">two</a>
            <a href="drop1">three</a>
            <a href="drop1">four</a>
            <a href="drop1">five</a>
          </div>
        </div>
        <div className="drop">
          <span>
            Hover &nbsp;
            <img src="/arrow.png" className="arrow" />
          </span>
          <div className="content">
            <a href="drop1">SSSS</a>
            <a href="drop1">SSSS</a>
            <a href="drop1">SSSS</a>
            <a href="drop1">SSSS</a>
            <a href="drop1">SSSS</a>
          </div>
        </div>
        <div className="drop">
          <span>
            Drop &nbsp;
            <img src="/arrow.png" className="arrow" />
          </span>
          <div className="content">
            <a href="drop1">one</a>
            <a href="drop1">two</a>
            <a href="drop1">three</a>
            <a href="drop1">four</a>
            <a href="drop1">five</a>
          </div>
        </div>
      </div> */}
    </>
  );
}

export default Navbar;
