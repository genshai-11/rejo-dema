import { useTranslation } from 'react-i18next';
import {
  categoryLabelsKO,
  familyCardLocalizationsKO,
  galleryMomentLocalizationsKO,
  ingredientStoryLocalizationsKO,
  productLocalizationsKO,
  systemRoleLabelsKO,
  systemStepLocalizationsKO,
} from '../data/localization';
import {
  familyCards,
  ingredientStories,
  orderedProducts,
  productGalleryMoments,
  products,
  systemSteps,
  type ProductCategory,
  type ProductRecord,
  type SystemRole,
} from '../data/products';

function isKorean(language: string) {
  return language === 'ko' || language.startsWith('ko-');
}

function localizeCategory(category: ProductCategory, ko: boolean) {
  return (ko ? categoryLabelsKO[category] ?? category : category) as ProductCategory;
}

function localizeSystemRole(role: SystemRole, ko: boolean) {
  return (ko ? systemRoleLabelsKO[role] ?? role : role) as SystemRole;
}

function localizeProduct(product: ProductRecord, ko: boolean): ProductRecord {
  if (!ko) return product;

  const localized = productLocalizationsKO[product.slug];
  if (!localized) {
    return {
      ...product,
      category: localizeCategory(product.category, ko),
      systemRole: localizeSystemRole(product.systemRole, ko),
    };
  }

  return {
    ...product,
    ...localized,
    category: localizeCategory(product.category, ko),
    systemRole: localizeSystemRole(product.systemRole, ko),
  };
}

export function useLocalizedProduct(product: ProductRecord) {
  const { i18n } = useTranslation();
  return localizeProduct(product, isKorean(i18n.resolvedLanguage || i18n.language));
}

export function useLocalizedProducts(productList: ProductRecord[]) {
  const { i18n } = useTranslation();
  const ko = isKorean(i18n.resolvedLanguage || i18n.language);
  return productList.map((product) => localizeProduct(product, ko));
}

export function useLocalizedProductsByName() {
  const localizedProducts = useLocalizedProducts(products);
  return Object.fromEntries(localizedProducts.map((product) => [product.exactName, product])) as Record<string, ProductRecord>;
}

export function useLocalizedOrderedProducts() {
  return useLocalizedProducts(orderedProducts);
}

export function useLocalizedSystemSteps() {
  const { i18n } = useTranslation();
  const ko = isKorean(i18n.resolvedLanguage || i18n.language);

  return systemSteps.map((step) => {
    const localized = systemStepLocalizationsKO[step.step];
    return ko && localized ? { ...step, ...localized } : step;
  });
}

export function useLocalizedIngredientStories() {
  const { i18n } = useTranslation();
  const ko = isKorean(i18n.resolvedLanguage || i18n.language);

  return ingredientStories.map((story) => {
    const localized = ingredientStoryLocalizationsKO[story.name];
    return ko && localized ? { ...story, ...localized } : story;
  });
}

export function useLocalizedFamilyCards() {
  const { i18n } = useTranslation();
  const ko = isKorean(i18n.resolvedLanguage || i18n.language);

  return familyCards.map((card) => {
    const localized = familyCardLocalizationsKO[card.title];
    return ko && localized ? { ...card, ...localized } : card;
  });
}

export function useLocalizedProductGalleryMoments() {
  const { i18n } = useTranslation();
  const ko = isKorean(i18n.resolvedLanguage || i18n.language);

  return productGalleryMoments.map((moment) => {
    const localized = galleryMomentLocalizationsKO[moment.title];
    return ko && localized ? { ...moment, ...localized } : moment;
  });
}

export function useIsKoreanLanguage() {
  const { i18n } = useTranslation();
  return isKorean(i18n.resolvedLanguage || i18n.language);
}
