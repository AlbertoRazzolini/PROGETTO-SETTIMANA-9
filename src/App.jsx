import { Component } from "react";
import Header from "./staticComponents/Header.jsx";
import Footer from "./staticComponents/Footer.jsx";
import "./App.css";

class App extends Component {
  state = {
    searchTerm: "",
  };

  setSearchTerm = (searchTerm) => {
    this.setState({ searchTerm });
  };

  render() {
    return (
      <>
        <Header
          searchTerm={this.state.searchTerm}
          setSearchTerm={this.setSearchTerm}
        />
        <Footer />
      </>
    );
  }
}

export default App;
