# Carrusel de imágenes en el modal de proyecto

## Contexto

`lib/projectsData.ts` define cada proyecto con dos campos de imagen:

- `img`: miniatura usada en las tarjetas de la grilla de proyectos (`app/page.tsx`).
- `coverImg`: imagen de cabecera mostrada en `components/project-modal.tsx`, con fallback a `img` cuando no está definida (`project.coverImg || project.img`).

Actualmente ambos son siempre `string`. El objetivo es poder añadir varias capturas de pantalla a un proyecto y que el modal las muestre como un carrusel navegable con flechas, puntos indicadores y swipe táctil, sin afectar a las tarjetas de la grilla.

## Alcance

- Cambiar el tipo de `coverImg` a `string | string[]`.
- `img` (miniatura de grilla) no cambia: sigue siendo `string`.
- El carrusel vive únicamente en `ProjectModal`.
- Los proyectos existentes en `projectsData.ts` no requieren cambios (siguen usando `coverImg` como string).

Fuera de alcance:
- Carrusel o galería en la grilla de tarjetas de la página principal.
- Lightbox / zoom de imagen a pantalla completa.
- Precarga o lazy-loading avanzado de imágenes del carrusel más allá del comportamiento por defecto del navegador/Next `<img>`.

## Dependencia

`embla-carousel-react@8.6.0` ya está en `package.json` pero no se usa en ningún componente. Se añadirá `components/ui/carousel.tsx` siguiendo el patrón shadcn/ui estándar (mismo estilo que `components/ui/dialog.tsx`, `accordion.tsx`), exponiendo `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext` y el hook `useCarousel` para leer el índice activo (necesario para los puntos indicadores).

## Cambios

### 1. `lib/projectsData.ts`

- Hoy no existe ningún tipo formal para un proyecto (`ProjectModalProps.project` es `any`). Se añade y exporta una interfaz `Project` con `coverImg: string | string[]` (y el resto de campos actuales: `title`, `text`, `img`, `links`, `category`, `stack`, `selector`).
- `projectsData` se tipa como `Project[]`.
- No se modifica ningún dato existente.

### 2. `components/ui/carousel.tsx` (nuevo)

Componente estándar shadcn/ui sobre Embla:
- `Carousel`: wrapper que inicializa `useEmblaCarousel`, expone contexto (api, índice actual, `scrollPrev`/`scrollNext`, flags `canScrollPrev`/`canScrollNext`).
- `CarouselContent` / `CarouselItem`: contenedor y slide.
- `CarouselPrevious` / `CarouselNext`: botones de flecha, deshabilitados en los extremos si no hay loop.
- Soporte de swipe táctil viene gratis de Embla (drag habilitado por defecto).

### 3. `components/project-modal.tsx`

- `ProjectModalProps.project` pasa de `any` a `Project | null` (importado de `lib/projectsData.ts`).
- Normalizar `coverImg`/`img` a un array de imágenes: `const images = Array.isArray(project.coverImg) ? project.coverImg : [project.coverImg || project.img].filter(Boolean)`.
- Si `images.length <= 1`: renderizar `<img>` simple como hoy (sin montar el carrusel), usando `images[0]`.
- Si `images.length > 1`: renderizar `Carousel` con:
  - Un `CarouselItem` por imagen, mismas clases de tamaño/recorte que la imagen actual (`w-full h-40 sm:h-48 md:h-64 object-cover object-top rounded-lg sm:rounded-xl`) para que el layout no salte entre proyectos con y sin carrusel.
  - `CarouselPrevious` / `CarouselNext` superpuestos a los lados (botones circulares semitransparentes, estilo consistente con el resto del modal: `bg-slate-700/50`, `hover:bg-slate-700/80`, ícono `lucide-react`).
  - Puntos indicadores debajo de la imagen (fila de botones circulares pequeños), uno por imagen, el activo resaltado en `teal-400` (color de acento ya usado en el modal para el título). Cada punto navega directamente a esa imagen (`emblaApi.scrollTo(index)`).

## Casos borde

- `coverImg` no definido y `img` string único → comportamiento actual sin cambios (imagen simple).
- `coverImg` es array de 1 elemento → se trata igual que string único, sin controles de carrusel.
- `coverImg` es array vacío `[]` → cae a `img` como single image (mismo `.filter(Boolean)` cubre este caso al quedar el array vacío tras filtrar).

## Testing

- Verificación manual en navegador (dev server): abrir modal de un proyecto con `coverImg` string (comportamiento sin cambios), y de un proyecto de prueba con `coverImg` array de 3+ imágenes (flechas, puntos, swipe táctil vía devtools mobile emulation).
- `tsc`/build para confirmar que el nuevo tipo de `coverImg` no rompe otros consumidores (`app/page.tsx` usa `img`, no `coverImg`, así que no debería verse afectado).
