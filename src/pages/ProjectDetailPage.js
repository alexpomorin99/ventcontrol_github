import React, { useEffect, useState } from "react";
import { getProject, getPurchases } from "../api";

export default function ProjectDetailPage({ projectId }) {
  const [project, setProject] = useState(null);
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProject(projectId), getPurchases(projectId)])
      .then(([p, pur]) => {
        setProject(p);
        setPurchases(pur);
      })
      .finally(() => setLoading(false));
  }, [projectId]);

  if (loading) return <div>Загрузка...</div>;
  if (!project) return <div>Проект не найден</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Проект: {project.name}</h1>
      <p>Статус: {project.status}</p>

      <h2>Закупки</h2>
      <table>
        <thead>
          <tr>
            <th>Наименование</th>
            <th>Сумма</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map(p => (
            <tr key={p.id}>
              <td>{p.itemName}</td>
              <td>{p.amount}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
