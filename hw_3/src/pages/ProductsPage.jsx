import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProducts, addProduct, deleteProduct } from "../api/productsApi";
import ProductForm from "../components/ProductForm";
import ProductsList from "../components/ProductsList";

const ProductsPage = () => {
  const queryClient = useQueryClient();

  const {
    data: products = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const addMutation = useMutation({
    mutationFn: addProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  if (isLoading) return <h2 className="status">Загрузка...</h2>;

  if (error) return <h2 className="status error">Ошибка загрузки товаров</h2>;

  return (
    <div className="page">
      <h1>Каталог товаров</h1>

      <ProductForm onAdd={addMutation.mutate} />

      <ProductsList products={products} onDelete={deleteMutation.mutate} />
    </div>
  );
};

export default ProductsPage;