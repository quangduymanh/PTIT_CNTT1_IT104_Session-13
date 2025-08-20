import React, { Component } from "react";

type MyState = {
  name: string;
};

class Exercises01 extends Component<{}, MyState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "Quàng Duy Mạnh"
    };
  }

  render() {
    return (
      <div>
        <h2>Xin chào, tôi là {this.state.name}</h2>
      </div>
    );
  }
}

export default Exercises01;
