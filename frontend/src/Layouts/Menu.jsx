import { useState } from "react";
import "./style/menu.css";
import { Link } from "react-router-dom";
function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="continar">
        <nav className="navbar">
          <button className="menu-btn" onClick={() => setOpen(!open)}>
            Menu <span className={open ? "arrow rotate" : "arrow"}>▼</span>
          </button>
          <div className="banner">
            <img src="/banner.png" alt="Banner 1" />
            <img src="/banner2.png" alt="Banner 2" />
            <img src="/banner3.png" alt="Banner 3" />
            <img src="/banner4.png" alt="Banner 4" />
          </div>
        </nav>

        <div className="main">
          <form>
            {open && (
              <div className="dropdown">
                <section className="section">
                  <input type="reset" value="Clear" className="btn" />

                  <h1 className="topich">
                    <strong>የምግብ አይነቶች</strong>
                  </h1>
                  <section>
                    <div className="div1">
                      <h1>የፆም ምግቦች</h1>
                      <table>
                        <ul>
                          <tr>
                            <th>Type</th>
                            <th>price</th>
                            <th>select</th>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                        </ul>
                      </table>
                    </div>
                    <div className="div2">
                      <h1>የፍስክ ምግቦች</h1>

                      <table>
                        <ul>
                          <tr>
                            <th>Type</th>
                            <th>price</th>
                            <th>select</th>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                        </ul>
                      </table>
                    </div>
                    <div className="div3">
                      <h1>ሌሎችም</h1>

                      <table>
                        <ul>
                          <tr>
                            <th>Type</th>
                            <th>price</th>
                            <th>select</th>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                        </ul>
                      </table>
                    </div>
                  </section>
                  <h1 className="topich">
                    <strong>የመጠጥ አይነቶች</strong>
                  </h1>
                  <section>
                    <div className="div1">
                      <h1>የአልኮል መጠጦች</h1>
                      <table>
                        <ul>
                          <tr>
                            <th>Type</th>
                            <th>price</th>
                            <th>select</th>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                        </ul>
                      </table>
                    </div>
                    <div className="div2">
                      <h1>ለስላሳ መጠጦች</h1>

                      <table>
                        <ul>
                          <tr>
                            <th>Type</th>
                            <th>price</th>
                            <th>select</th>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                        </ul>
                      </table>
                    </div>
                    <div className="div3">
                      <h1>ሌሎች</h1>

                      <table>
                        <ul>
                          <tr>
                            <th>Type</th>
                            <th>price</th>
                            <th>select</th>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <li title="ማዘዝ ይችላሉ">Food</li>
                            </td>
                            <td>100</td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                        </ul>
                      </table>
                    </div>
                  </section>
                </section>
              </div>
            )}
          </form>
        </div>

        <div className="right">
          <h2>all price is</h2>
          <Link to="/customer">Go</Link>
        </div>
      </div>
    </>
  );
}
export default Menu;
