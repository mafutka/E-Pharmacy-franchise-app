"use client"

import { useRouter } from "next/navigation"
import type { StatisticsResponse } from "../../../../types/statistics"
import scss from "./StatsCard.module.scss"

type StatsCardsProps = {
  data: Pick<
    StatisticsResponse,
    "totalProducts" | "totalSuppliers" | "totalCustomers"
  >
}

function StatIcon({
  type,
}: {
  type: "products" | "suppliers" | "customers"
}) {
  if (type === "products") {
    return (
      <svg className={scss.icon}>
        <use href="/sprite.svg#icon-coins" />
      </svg>
    )
  }

  return (
    <svg className={scss.icon}>
      <use href="/sprite.svg#icon-chels" />
    </svg>
  )
}

export default function StatsCards({ data }: StatsCardsProps) {
  const router = useRouter()

  const stats = [
    {
      id: "products",
      label: "All products",
      value: data.totalProducts,
      icon: "products",
      path: "/medicine",
    },
    {
      id: "suppliers",
      label: "All suppliers",
      value: data.totalSuppliers,
      icon: "suppliers",
      path: "/suppliers",
    },
    {
      id: "customers",
      label: "All customers",
      value: data.totalCustomers,
      icon: "customers",
      path: "/customers",
    },
  ] as const

  return (
    <section className={scss.statsGrid} aria-label="General statistics">
      {stats.map((stat) => (
        <button
          key={stat.id}
          type="button"
          className={scss.statCard}
          onClick={() => router.push(stat.path)}
        >
          <span className={scss.statLabel}>
            <span className={scss.statIcon}>
              <StatIcon type={stat.icon} />
            </span>
            <span>{stat.label}</span>
          </span>

          <span className={scss.statValue}>
            {stat.value.toLocaleString("en-US")}
          </span>
        </button>
      ))}
    </section>
  )
}