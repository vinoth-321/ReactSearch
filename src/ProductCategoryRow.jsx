export default function ProductCategoryRow({ category }) {
  return (
    <tr>
      <th colSpan="2" className="text-left font-bold">
        {category}
      </th>
    </tr>
  );
}
