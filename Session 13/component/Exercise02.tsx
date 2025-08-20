import React, { Component } from "react";

type MyState = {
  id: number;
  name: string;
  birthday: string;
  address: string;
};

class Exercise02 extends Component<{}, MyState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      id: 1,
      name: "Quàng Duy Mmạnh",
      birthday: "20/12/2023",
      address: "Thanh Xuân, Hà Nội"
    };
  }

  render() {
    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <p><strong>id:</strong> {this.state.id}</p>
        <p><strong>Tên:</strong> {this.state.name}</p>
        <p><strong>Ngày sinh:</strong> {this.state.birthday}</p>
        <p><strong>Địa chỉ:</strong> {this.state.address}</p>
      </div>
    );
  }
}

export default Exercise02;
