"use client"

import { useEffect, useState } from "react"
import { updateProduct } from "@/services/productApi"
import { Product } from "@/types/shop"
import Input from "../Input/Input"
import scss from "./EditMedicineModal.module.scss"

type Props = {
  product: Product
  shopId: string
  onClose: () => void
  onSuccess?: () => void
}

export default function EditMedicineModal({
  product,
  shopId,
  onClose,
  onSuccess,
}: Props) {
  const [name, setName] = useState(product.name)
  const [price, setPrice] = useState(String(product.price))
  const [description, setDescription] = useState(
    product.description || ""
  )
  const [category, setCategory] = useState(
    product.category || ""
  )
  const [brand, setBrand] = useState(product.brand)
  const [stock, setStock] = useState(
    String(product.stock)
  )

  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setName(product.name)
    setPrice(String(product.price))
    setDescription(product.description || "")
    setCategory(product.category || "")
    setBrand(product.brand)
    setStock(String(product.stock))
    setFile(null)
  }, [product])

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    try {
      setLoading(true)

      const formData = new FormData()

      formData.append("name", name)
      formData.append("price", price)
      formData.append("description", description)
      formData.append("category", category)
      formData.append("brand", brand)
      formData.append("stock", stock)

      if (file) {
        formData.append("image", file)
      }

      await updateProduct(
        shopId,
        product._id,
        formData
      )

      onSuccess?.()
      onClose()
    } catch (error) {
      console.error(error)
      alert("Error updating product")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className={scss.overlay}
      onClick={onClose}
    >
      <div
        className={scss.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={scss.close}
          onClick={onClose}
        >
          ×
        </button>

        <h2>Edit medicine</h2>

        {product.image && (
          <img
            src={`http://localhost:3000${product.image}`}
            alt={product.name}
          />
        )}
 <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setFile(
                e.target.files?.[0] || null
              )
            }
          />
        <form onSubmit={handleSubmit}>
         <Input label="Medicine Name">
  <input
    placeholder="Medicine Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    required
  />
</Input>

<Input label="Price">
  <input
    type="number"
    placeholder="Price"
    value={price}
    onChange={(e) => setPrice(e.target.value)}
    required
  />
</Input>

<Input label="Description">
  <textarea
    placeholder="Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />
</Input>

          <div className={scss.actions}>
            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : "Save medicine"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}