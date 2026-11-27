import React, { useState } from 'react'
import { faTruck, faVolumeHigh } from '@fortawesome/free-solid-svg-icons'
import { faClock, faCreditCard } from '@fortawesome/free-regular-svg-icons'
import ClipLoader from 'react-spinners/ClipLoader'
import { useQuery } from '@tanstack/react-query'
import styles from './Home.module.scss'
import Banner from './components/Banner/Banner'
import ImageZoom from '@/shared/components/ImageZoom/ImageZoom'
import CategoryMenu from '@/features/products/components/CategoryMenu/CategoryMenu'
import ProductsList from '@/features/products/components/ProductsList/ProductsList'
import FeatureCard from '@/shared/components/FeatureCard/FeatureCard'
import useProductRoute from '@/shared/hooks/useProductRoute'
import { productQueries } from '@/features/products/queries'
import type { Category as CategoryType } from '@/features/products/types'
import ErrorMessage from '@/shared/components/ErrorMessage/ErrorMessage'

const PRODUCTS_LIST_LIMIT = 12

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryType | null>(null)
  const { goToProductDetails } = useProductRoute()
  const { data: categories } = useQuery(productQueries.categories())
  const currentCategory = selectedCategory ?? categories?.[0] ?? null
  const {
    data: categoryProducts,
    isLoading: isCategoryProductsLoading,
    isError: isCategoryProductsError,
  } = useQuery({
    ...productQueries.byCategory({
      category: currentCategory?.slug ?? '',
      limit: PRODUCTS_LIST_LIMIT,
    }),
    enabled: currentCategory !== null,
  })
  const onProductClick = (productId: number) => {
    goToProductDetails(productId)
  }

  return (
    <>
      <div className="container">
        <Banner />
        <section className={`${styles.featureCardBox} pt-35 flex`}>
          <FeatureCard
            icon={faTruck}
            title="Free Shipping"
            description="Free Shipping World Wide"
          />
          <FeatureCard
            icon={faClock}
            title="24 X 7 service"
            description="Online service for 24 X 7"
          />
          <FeatureCard
            icon={faVolumeHigh}
            title="Festival offer"
            description="New online special festival offer"
          />
          <FeatureCard
            icon={faCreditCard}
            title="Online payment"
            description="New online special festival offer"
          />
        </section>

        <section className="pt-65">
          <div className="flex gap-25">
            <CategoryMenu
              activeCategory={currentCategory?.slug}
              categories={categories || []}
              onCategoryClick={setSelectedCategory}
            />
            <div className="category-list-container category-list-box">
              {isCategoryProductsError ? (
                <ErrorMessage />
              ) : isCategoryProductsLoading ? (
                <div className="text-center">
                  <ClipLoader
                    size={40}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                  />
                </div>
              ) : (
                <ProductsList
                  products={categoryProducts?.products}
                  onProductClick={onProductClick}
                />
              )}
            </div>
          </div>
        </section>

        <section className="pt-60 pb-30">
          <ImageZoom
            src="/images/banners/03.png"
            alt="banner long"
            className="mb-20 "
          />
        </section>
      </div>
    </>
  )
}

export default Home
