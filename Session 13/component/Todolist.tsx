import React, { useState } from 'react';

interface Todo {
  id: number;
  name: string;
  assign: string;
  status: boolean;
  created_at: Date;
}

const formatDate = (date: Date) => {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0'); // tháng bắt đầu từ 0
  const yyyy = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`;
};

const Todolist: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 1,
      name: 'Thiết kế giao diện Header',
      assign: 'Nguyễn Văn A',
      status: false,
      created_at: new Date('2024-03-21T13:12:12')
    },
    {
      id: 2,
      name: 'Thiết kế giao diện Footer',
      assign: 'Nguyễn Văn B',
      status: true,
      created_at: new Date('2024-03-21T15:10:50')
    }
  ]);

  return (
    <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th>STT</th>
          <th>Tên công việc</th>
          <th>Người thực hiện</th>
          <th>Trạng thái</th>
          <th>Thời gian tạo</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo, index) => (
          <tr key={todo.id}>
            <td>{index + 1}</td>
            <td>{todo.name}</td>
            <td>{todo.assign}</td>
            <td>
              <span style={{
                padding: '2px 6px',
                borderRadius: '4px',
                color: '#fff',
                backgroundColor: todo.status ? 'green' : 'red'
              }}>
                {todo.status ? 'Hoàn thành' : 'Chưa hoàn thành'}
              </span>
            </td>
            <td>{formatDate(todo.created_at)}</td>
            <td>
              <button style={{ marginRight: '5px', backgroundColor: '#ffc107', border: 'none', padding: '4px 8px' }}>
                Sửa
              </button>
              <button style={{ backgroundColor: '#dc3545', color: '#fff', border: 'none', padding: '4px 8px' }}>
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Todolist;
