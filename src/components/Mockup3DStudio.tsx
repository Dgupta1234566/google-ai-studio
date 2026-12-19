import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Layers,
  Maximize,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Sparkles,
  Trash2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  filterProductsByCategory,
  getCategoryCounts,
} from '../data/catalog';
import { SizeUnit, formatMockupDimensions, getMockupByProductId } from '../data/mockups';
import {
  ALL_SIX_FACES,
  ArtworkOrientation,
  BOX_COLOR_SWATCHES,
  BoxFaceId,
  FaceArtworkConfig,
  FaceArtworkMap,
  MATERIAL_FINISHES,
  MaterialFinish,
  ProductSampleMockup,
  StudioBackdrop,
  createInitialFaceMap,
  formatOrderSummaryFor3D,
  getMockup3DProfile,
  getSampleMockupsForProduct,
  isPrintedShrinkSleeveSize,
  parseDimensionsMm,
} from '../data/mockup3d';
import { buildFullSixSideMockupFromPhoto } from '../utils/mockupAutoWrap';
import { CALENDAR_2026_MONTHS } from '../utils/calendar2026';
import { AppRoute } from './Navbar';
import {
  CameraPreset,
  Mockup3DViewport,
  Mockup3DViewportHandle,
} from './Mockup3DViewport';
import { MockupStudioInsights } from './MockupStudioInsights';

interface Mockup3DStudioProps {
  selectedProductId: string;
  selectedSizeId: string;
  unit: SizeUnit;
  onSelectProduct: (productId: string, defaultSizeId: string) => void;
  onSelectSize: (productId: string, sizeId: string) => void;
  onChangeUnit: (unit: SizeUnit) => void;
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

interface UploadedPhotoItem {
  id: string;
  name: string;
  dataUrl: string;
}

function buildFaceMapFromSample(sample: ProductSampleMockup): FaceArtworkMap {
  const map = createInitialFaceMap(sample.boxColor);
  for (const faceId of ALL_SIX_FACES) {
    map[faceId] = {
      ...map[faceId],
      imageDataUrl: sample.faces[faceId],
      backgroundColor: sample.boxColor,
      fit: 'cover',
      scale: 1,
      offsetX: 0,
      offsetY: 0,
      rotationDeg: 0,
    };
  }
  return map;
}

export function Mockup3DStudio({
  selectedProductId,
  selectedSizeId,
  unit,
  onSelectProduct,
  onSelectSize,
  onChangeUnit,
  onNavigate,
}: Mockup3DStudioProps) {
  const viewportRef = useRef<Mockup3DViewportHandle | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const calendarMultiFileInputRef = useRef<HTMLInputElement | null>(null);
  const calendarMonthFileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingCalendarMonthRef = useRef<number>(0);

  const product =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];
  const spec = getMockupByProductId(product.id)!;
  const activeSize =
    spec.standardSizes.find((s) => s.id === selectedSizeId) ??
    spec.standardSizes[0];
  const profile = getMockup3DProfile(product.id);
  const dimensions = useMemo(
    () => parseDimensionsMm(activeSize.mm, profile.archetype, activeSize.id),
    [activeSize.mm, profile.archetype, activeSize.id],
  );
  const [artworkOrientation, setArtworkOrientation] = useState<ArtworkOrientation>(
    () => (dimensions.width >= dimensions.height ? 'horizontal' : 'vertical'),
  );
  const productSamples = useMemo(
    () =>
      getSampleMockupsForProduct(
        product.id,
        dimensions,
        artworkOrientation,
        activeSize.id,
      ),
    [product.id, dimensions, artworkOrientation, activeSize.id],
  );

  const initialDefaultSample =
    product.id === 'shrink-film' && isPrintedShrinkSleeveSize(activeSize.id)
      ? productSamples.find(
          (s) =>
            s.id ===
            (activeSize.id === 'neck-band'
              ? 'shr-printed-neck'
              : 'shr-printed-tub'),
        ) ?? productSamples[0]
      : productSamples[0];

  const [targetFace, setTargetFace] = useState<'all' | BoxFaceId>('all');
  const [autoBuildSixSides, setAutoBuildSixSides] = useState<boolean>(true);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(
    () => initialDefaultSample?.id ?? null,
  );
  const [sourcePhotoUrl, setSourcePhotoUrl] = useState<string | null>(null);
  const [isComposingWrap, setIsComposingWrap] = useState<boolean>(false);

  const [faceArtworks, setFaceArtworks] = useState<FaceArtworkMap>(() =>
    initialDefaultSample
      ? buildFaceMapFromSample(initialDefaultSample)
      : createInitialFaceMap(profile.defaultBoxColor),
  );
  const [finish, setFinish] = useState<MaterialFinish>(
    () => initialDefaultSample?.finish ?? profile.recommendedFinish,
  );
  const [backdrop, setBackdrop] = useState<StudioBackdrop>('studio-paper');
  const [openAmount, setOpenAmount] = useState<number>(0);
  const [isFlippingAllPages, setIsFlippingAllPages] = useState<boolean>(false);
  const [calendarAccentColor, setCalendarAccentColor] = useState<string>(
    () => initialDefaultSample?.accentColor ?? '#D8006C',
  );
  const [calendarMonthPhotos, setCalendarMonthPhotos] = useState<(string | null)[]>(
    () => Array(12).fill(null),
  );
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const [activeCameraPreset, setActiveCameraPreset] =
    useState<CameraPreset>('hero');
  const [cameraPresetSignal, setCameraPresetSignal] = useState<{
    preset: CameraPreset;
    seq: number;
  } | null>(null);
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedPhotoItem[]>([]);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [isFullZoom, setIsFullZoom] = useState<boolean>(false);
  const isNativeFsRef = useRef<boolean>(false);
  const prevFullZoomRef = useRef<boolean>(false);
  const [browserCategory, setBrowserCategory] = useState<ProductCategory | 'All'>('All');
  const categoryCounts = useMemo(() => getCategoryCounts(PRODUCTS), []);
  const visibleBrowserProducts = useMemo(
    () => filterProductsByCategory(PRODUCTS, browserCategory),
    [browserCategory],
  );

  const toggleFullScreen = () => {
    setIsFullZoom((prev) => {
      const next = !prev;
      if (next) {
        const el = stageRef.current;
        if (el && typeof el.requestFullscreen === 'function' && !document.fullscreenElement) {
          el.requestFullscreen()
            .then(() => {
              isNativeFsRef.current = true;
            })
            .catch(() => {
              isNativeFsRef.current = false;
            });
        }
      } else if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
        isNativeFsRef.current = false;
        document.exitFullscreen().catch(() => {});
      }
      return next;
    });
  };

  useEffect(() => {
    const handleFsChange = () => {
      if (document.fullscreenElement) {
        isNativeFsRef.current = true;
      } else if (isNativeFsRef.current) {
        isNativeFsRef.current = false;
        setIsFullZoom(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const transitioned = prevFullZoomRef.current !== isFullZoom;
    prevFullZoomRef.current = isFullZoom;

    if (isFullZoom) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }

    let rafA = 0;
    let rafB = 0;
    if (transitioned) {
      rafA = window.requestAnimationFrame(() => {
        rafB = window.requestAnimationFrame(() => {
          viewportRef.current?.setCameraPreset(activeCameraPreset);
        });
      });
    }

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullZoom) {
        if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullZoom(false);
      }
    };
    if (isFullZoom) {
      window.addEventListener('keydown', handleEsc);
    }

    return () => {
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
      if (isFullZoom) {
        window.removeEventListener('keydown', handleEsc);
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFullZoom]);

  const validFaceIds = profile.editableFaces.map((f) => f.id);
  const effectiveTargetFace: 'all' | BoxFaceId =
    targetFace === 'all' || validFaceIds.includes(targetFace)
      ? targetFace
      : 'all';

  const activeConfig: FaceArtworkConfig =
    effectiveTargetFace === 'all'
      ? faceArtworks[validFaceIds[0] ?? 'front']
      : faceArtworks[effectiveTargetFace];

  const customMonthPhotosCount = calendarMonthPhotos.filter(Boolean).length;
  const hasAnyCustomPhoto =
    ALL_SIX_FACES.some((faceId) => faceArtworks[faceId].imageDataUrl !== null) ||
    customMonthPhotosCount > 0;

  const isCalendarProduct =
    profile.archetype === 'desk-calendar' || profile.archetype === 'wall-calendar';
  const activeCalendarMonthIndex = Math.min(
    11,
    Math.max(0, Math.round(openAmount * 11)),
  );
  const activeCalendarMonth = CALENDAR_2026_MONTHS[activeCalendarMonthIndex];

  useEffect(() => {
    if (!isCalendarProduct && isFlippingAllPages) {
      setIsFlippingAllPages(false);
    }
  }, [isCalendarProduct, isFlippingAllPages]);

  useEffect(() => {
    if (!isFlippingAllPages || !isCalendarProduct) return;
    let rafId = 0;
    let lastNow = performance.now();

    const stepFlip = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000));
      lastNow = now;
      setOpenAmount((prev) => {
        const next = prev + dt / 10.5;
        return next >= 1 ? 0 : next;
      });
      rafId = window.requestAnimationFrame(stepFlip);
    };

    rafId = window.requestAnimationFrame(stepFlip);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isFlippingAllPages, isCalendarProduct]);

  const applySampleMockup = (
    sample: ProductSampleMockup,
    syncRecommendedSize = true,
  ) => {
    setActiveSampleId(sample.id);
    setSourcePhotoUrl(null);
    setCalendarAccentColor(sample.accentColor);
    setFinish(sample.finish);
    const recommendedSize =
      syncRecommendedSize && sample.recommendedSizeId
        ? spec.standardSizes.find((s) => s.id === sample.recommendedSizeId)
        : undefined;
    if (recommendedSize) {
      const recDims = parseDimensionsMm(
        recommendedSize.mm,
        profile.archetype,
        recommendedSize.id,
      );
      const matched =
        getSampleMockupsForProduct(
          product.id,
          recDims,
          artworkOrientation,
          recommendedSize.id,
        ).find((s) => s.id === sample.id) ?? sample;
      setFaceArtworks(buildFaceMapFromSample(matched));
      onSelectSize(product.id, recommendedSize.id);
    } else {
      setFaceArtworks(buildFaceMapFromSample(sample));
    }
  };

  const composeSixSidesFromOnePhoto = async (
    dataUrl: string,
    targetProductId: string,
    targetArchetype: ReturnType<typeof getMockup3DProfile>['archetype'],
    targetProductName: string,
    targetSizeLabel: string,
    targetDimensions: ReturnType<typeof parseDimensionsMm>,
    targetOrientation: ArtworkOrientation = artworkOrientation,
    targetSizeId: string = activeSize.id,
  ) => {
    setIsComposingWrap(true);
    try {
      const { faceMap, palette } = await buildFullSixSideMockupFromPhoto(
        dataUrl,
        targetProductId,
        targetArchetype,
        targetProductName,
        targetSizeLabel,
        targetDimensions,
        targetOrientation,
        targetSizeId,
      );
      setFaceArtworks(faceMap);
      setCalendarAccentColor(palette.accentHex);
      setActiveSampleId(null);
      setSourcePhotoUrl(dataUrl);
    } finally {
      setIsComposingWrap(false);
    }
  };

  const handleOrientationChange = (nextOrientation: ArtworkOrientation) => {
    setArtworkOrientation(nextOrientation);
    if (sourcePhotoUrl) {
      void composeSixSidesFromOnePhoto(
        sourcePhotoUrl,
        product.id,
        profile.archetype,
        product.name,
        formatMockupDimensions(activeSize, unit),
        dimensions,
        nextOrientation,
        activeSize.id,
      );
      return;
    }

    if (activeSampleId) {
      const updatedSample = getSampleMockupsForProduct(
        product.id,
        dimensions,
        nextOrientation,
        activeSize.id,
      ).find((s) => s.id === activeSampleId);
      if (updatedSample) {
        setFaceArtworks(buildFaceMapFromSample(updatedSample));
      }
      return;
    }

    const targets: BoxFaceId[] =
      effectiveTargetFace === 'all' ? ALL_SIX_FACES : [effectiveTargetFace];
    targets.forEach((faceId) => {
      const url = faceArtworks[faceId]?.imageDataUrl;
      if (!url) return;
      const probe = new Image();
      probe.onload = () => {
        const naturalIsHoriz = probe.naturalWidth > probe.naturalHeight * 1.04;
        const naturalIsVert = probe.naturalHeight > probe.naturalWidth * 1.04;
        const targetRot = naturalIsHoriz
          ? nextOrientation === 'horizontal'
            ? 0
            : 90
          : naturalIsVert
            ? nextOrientation === 'vertical'
              ? 0
              : 90
            : nextOrientation === 'vertical'
              ? 90
              : 0;
        setFaceArtworks((prev) => ({
          ...prev,
          [faceId]: { ...prev[faceId], rotationDeg: targetRot },
        }));
      };
      probe.src = url;
    });
  };

  const handleProductChange = (nextProductId: string) => {
    const nextProduct =
      PRODUCTS.find((p) => p.id === nextProductId) ?? PRODUCTS[0];
    const nextSpec = getMockupByProductId(nextProductId);
    const nextProfile = getMockup3DProfile(nextProductId);
    const firstSize =
      nextProductId === 'shrink-film'
        ? nextSpec?.standardSizes.find((s) => s.id === 'pof-12in') ??
          nextSpec?.standardSizes[0]
        : nextSpec?.standardSizes[0];
    const firstSizeId = firstSize?.id ?? '';
    onSelectProduct(nextProductId, firstSizeId);
    setOpenAmount(0);
    setIsFlippingAllPages(false);
    setTargetFace('all');

    const nextIsCalendar =
      nextProfile.archetype === 'desk-calendar' ||
      nextProfile.archetype === 'wall-calendar';
    if (!isCalendarProduct || !nextIsCalendar) {
      setCalendarMonthPhotos(Array(12).fill(null));
    }

    const nextDims = firstSize
      ? parseDimensionsMm(firstSize.mm, nextProfile.archetype, firstSizeId)
      : dimensions;
    const nextOrientation: ArtworkOrientation =
      nextDims.width >= nextDims.height ? 'horizontal' : 'vertical';
    setArtworkOrientation(nextOrientation);

    if (sourcePhotoUrl) {
      const sizeStr = firstSize
        ? formatMockupDimensions(firstSize, unit)
        : '';
      void composeSixSidesFromOnePhoto(
        sourcePhotoUrl,
        nextProduct.id,
        nextProfile.archetype,
        nextProduct.name,
        sizeStr,
        nextDims,
        nextOrientation,
        firstSizeId,
      );
      setFinish(nextProfile.recommendedFinish);
      return;
    }

    const nextSamples = getSampleMockupsForProduct(
      nextProductId,
      nextDims,
      nextOrientation,
      firstSizeId,
    );
    if (nextSamples[0]) {
      setActiveSampleId(nextSamples[0].id);
      setCalendarAccentColor(nextSamples[0].accentColor);
      setFinish(nextSamples[0].finish);
      setFaceArtworks(buildFaceMapFromSample(nextSamples[0]));
      return;
    }

    setActiveSampleId(null);
    setCalendarAccentColor('#D8006C');
    setFinish(nextProfile.recommendedFinish);
    setFaceArtworks(createInitialFaceMap(nextProfile.defaultBoxColor));
  };

  const handleSizeSelect = (sizeId: string) => {
    onSelectSize(product.id, sizeId);
    const chosenSize = spec.standardSizes.find((s) => s.id === sizeId);
    if (!chosenSize) return;
    const nextDims = parseDimensionsMm(chosenSize.mm, profile.archetype, sizeId);

    if (sourcePhotoUrl) {
      void composeSixSidesFromOnePhoto(
        sourcePhotoUrl,
        product.id,
        profile.archetype,
        product.name,
        formatMockupDimensions(chosenSize, unit),
        nextDims,
        artworkOrientation,
        sizeId,
      );
      return;
    }

    const updatedSamples = getSampleMockupsForProduct(
      product.id,
      nextDims,
      artworkOrientation,
      sizeId,
    );

    if (product.id === 'shrink-film') {
      const wantPrinted = isPrintedShrinkSleeveSize(sizeId);
      const targetSampleId = wantPrinted
        ? activeSampleId?.startsWith('shr-printed')
          ? activeSampleId
          : sizeId === 'neck-band'
            ? 'shr-printed-neck'
            : 'shr-printed-tub'
        : activeSampleId && !activeSampleId.startsWith('shr-printed')
          ? activeSampleId
          : sizeId === 'pof-16in'
            ? 'shr-multipack'
            : 'shr-energy';
      const chosenSample =
        updatedSamples.find((s) => s.id === targetSampleId) ?? updatedSamples[0];
      if (chosenSample) {
        setActiveSampleId(chosenSample.id);
        setFinish(chosenSample.finish);
        setCalendarAccentColor(chosenSample.accentColor);
        setFaceArtworks(buildFaceMapFromSample(chosenSample));
      }
      return;
    }

    if (activeSampleId) {
      const updatedSample = updatedSamples.find((s) => s.id === activeSampleId);
      if (updatedSample) {
        setFaceArtworks(buildFaceMapFromSample(updatedSample));
      }
    }
  };

  const updateFaces = (
    updater: (prev: FaceArtworkConfig) => FaceArtworkConfig,
  ) => {
    setFaceArtworks((prev) => {
      const next = { ...prev };
      const targets: BoxFaceId[] =
        effectiveTargetFace === 'all' ? ALL_SIX_FACES : [effectiveTargetFace];
      for (const faceId of targets) {
        next[faceId] = updater(next[faceId]);
      }
      return next;
    });
  };

  const applyPhotoDataUrl = (dataUrl: string) => {
    if (autoBuildSixSides && effectiveTargetFace === 'all') {
      let targetSizeObj = activeSize;
      let targetDims = dimensions;
      if (
        product.id === 'shrink-film' &&
        !isPrintedShrinkSleeveSize(activeSize.id)
      ) {
        const printedSize =
          spec.standardSizes.find((s) => s.id === 'full-sleeve') ?? activeSize;
        onSelectSize(product.id, printedSize.id);
        targetSizeObj = printedSize;
        targetDims = parseDimensionsMm(
          printedSize.mm,
          profile.archetype,
          printedSize.id,
        );
      }
      void composeSixSidesFromOnePhoto(
        dataUrl,
        product.id,
        profile.archetype,
        product.name,
        formatMockupDimensions(targetSizeObj, unit),
        targetDims,
        artworkOrientation,
        targetSizeObj.id,
      );
      return;
    }

    setActiveSampleId(null);
    updateFaces((cfg) => ({
      ...cfg,
      imageDataUrl: dataUrl,
      fit: isCalendarProduct ? 'contain' : 'cover',
      scale: 1,
      offsetX: 0,
      offsetY: 0,
    }));
  };

  const handleApplyOriginalProductPhoto = () => {
    if (!product.image) return;
    setAutoBuildSixSides(true);
    setTargetFace('all');
    void composeSixSidesFromOnePhoto(
      product.image,
      product.id,
      profile.archetype,
      product.name,
      formatMockupDimensions(activeSize, unit),
      dimensions,
      artworkOrientation,
      activeSize.id,
    );
  };

  const readFilesAndApply = (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter((f) =>
      f.type.startsWith('image/'),
    );
    if (fileArray.length === 0) return;

    const assignCalendarMulti = isCalendarProduct && fileArray.length > 1;
    fileArray.slice(0, 12).forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== 'string') return;
        const dataUrl = reader.result;
        const item: UploadedPhotoItem = {
          id: `${Date.now()}-${index}-${file.name}`,
          name: file.name,
          dataUrl,
        };
        setUploadedPhotos((prev) => [item, ...prev.slice(0, 11)]);
        if (assignCalendarMulti) {
          setCalendarMonthPhotos((prev) => {
            const next = [...prev];
            next[index] = dataUrl;
            return next;
          });
        }
        if (index === 0) {
          applyPhotoDataUrl(dataUrl);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const readCalendarMultiFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 12);
    if (fileArray.length === 0) return;

    fileArray.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== 'string') return;
        const dataUrl = reader.result;
        setCalendarMonthPhotos((prev) => {
          const next = [...prev];
          next[index] = dataUrl;
          return next;
        });
        setUploadedPhotos((prev) => [
          {
            id: `${Date.now()}-cal-${index}-${file.name}`,
            name: file.name,
            dataUrl,
          },
          ...prev.slice(0, 11),
        ]);
        if (index === 0) {
          setIsFlippingAllPages(false);
          setOpenAmount(0);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const readSingleCalendarMonthFile = (
    files: FileList | File[],
    monthIdx: number,
  ) => {
    const file = Array.from(files).find((f) => f.type.startsWith('image/'));
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const dataUrl = reader.result;
      setCalendarMonthPhotos((prev) => {
        const next = [...prev];
        next[monthIdx] = dataUrl;
        return next;
      });
      setUploadedPhotos((prev) => [
        {
          id: `${Date.now()}-cal-m${monthIdx}-${file.name}`,
          name: file.name,
          dataUrl,
        },
        ...prev.slice(0, 11),
      ]);
      setIsFlippingAllPages(false);
      setOpenAmount(monthIdx / 11);
    };
    reader.readAsDataURL(file);
  };

  const triggerCalendarMonthUpload = (monthIdx: number) => {
    pendingCalendarMonthRef.current = monthIdx;
    calendarMonthFileInputRef.current?.click();
  };

  const triggerPreset = (preset: CameraPreset) => {
    setActiveCameraPreset(preset);
    setCameraPresetSignal((prev) => ({
      preset,
      seq: (prev?.seq ?? 0) + 1,
    }));
  };

  const handleDownloadSnapshot = () => {
    const dataUrl = viewportRef.current?.capturePngDataUrl();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${product.id}-${activeSize.id}-3d-mockup.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetBlank = () => {
    setActiveSampleId(null);
    setSourcePhotoUrl(null);
    setCalendarAccentColor('#D8006C');
    setCalendarMonthPhotos(Array(12).fill(null));
    setTargetFace('all');
    setFaceArtworks(createInitialFaceMap(profile.defaultBoxColor));
    setFinish(profile.recommendedFinish);
    setOpenAmount(0);
    setIsFlippingAllPages(false);
    setAutoRotate(false);
    triggerPreset('hero');
  };

  const cameraButtons: { id: CameraPreset; label: string }[] = [
    { id: 'hero', label: '3/4' },
    { id: 'front', label: 'Front' },
    { id: 'back', label: 'Back' },
    { id: 'left', label: 'Left' },
    { id: 'right', label: 'Right' },
    { id: 'top', label: 'Top' },
    { id: 'bottom', label: 'Bottom' },
  ];

  return (
    <div data-testid="mockup-3d-studio" className="space-y-5">
      {/* Top 21-Product Visual Switcher inside 3D Studio */}
      <div
        data-testid="studio-all-products-bar"
        className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-3 sm:p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              All {PRODUCTS.length} Products · Switch 3D Model
            </span>
            <span className="hidden sm:inline font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
              Click any product to load its 3D structure &amp; 4 sample mockups
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setBrowserCategory('All')}
              className={`px-2.5 py-1 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                browserCategory === 'All'
                  ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                  : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {PRODUCT_CATEGORIES.map((category) => {
              const active = browserCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setBrowserCategory(category)}
                  className={`px-2.5 py-1 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                      : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                  }`}
                >
                  {category} ({categoryCounts[category]})
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex overflow-x-auto pb-1.5 sm:pb-0 sm:grid sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-1.5">
          {visibleBrowserProducts.map((item) => {
            const isSelected = item.id === product.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`studio-product-chip-${item.id}`}
                onClick={() => handleProductChange(item.id)}
                className={`shrink-0 w-[180px] sm:w-auto flex items-center gap-2.5 p-1.5 border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#111318] text-white border-[#D8006C] ring-1 ring-[#D8006C] dark:bg-[#FAF8F4] dark:text-[#111318]'
                    : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/14 dark:border-[#FAF8F4]/14 hover:border-[#D8006C]'
                }`}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-11 h-11 object-cover contrast-[1.05] saturate-[1.06] shrink-0 border border-[#111318]/12 bg-white"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div
                    className={`font-mono-tech text-[9px] font-semibold tabular-nums leading-none ${
                      isSelected
                        ? 'text-[#FF4D9D] dark:text-[#D8006C]'
                        : 'text-[#525866] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {item.number}
                  </div>
                  <div className="font-semibold text-[11px] leading-tight truncate mt-0.5">
                    {item.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: 3D Stage + Technical Workbench below Side Artwork Preview */}
      <div className={isFullZoom ? 'contents' : 'lg:col-span-7 xl:col-span-8 space-y-5'}>
      {/* Left 3D Stage (supports full-screen viewport mode across laptop, tablet & mobile) */}
      <div
        ref={stageRef}
        data-testid="mockup-3d-stage"
        className={
          isFullZoom
            ? 'fixed inset-0 w-screen h-[100dvh] z-[9999] bg-[#EFECE4] dark:bg-[#151820] flex flex-col overflow-hidden'
            : 'bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 flex flex-col'
        }
      >
        {/* Top Stage Metadata Bar (inline mode only; full-screen uses floating compact HUD) */}
        {!isFullZoom && (
          <div className="px-4 py-3 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1 tabular-nums shrink-0">
                {product.number}
              </span>
              <div className="min-w-0">
                <div className="font-display font-black text-base sm:text-lg uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] truncate">
                  {product.name} · 3D Live Preview
                </div>
                <div className="font-mono-tech text-[11px] text-[#525866] dark:text-[#9CA3AF] truncate">
                  {activeSize.label} ({formatMockupDimensions(activeSize, unit)}) ·{' '}
                  {MATERIAL_FINISHES.find((f) => f.id === finish)?.label}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] hidden sm:inline">
                Backdrop
              </span>
              {(
                [
                  { id: 'studio-paper', label: 'Warm Studio', swatch: '#EFECE4' },
                  { id: 'pure-white', label: 'Clean White', swatch: '#FFFFFF' },
                  { id: 'charcoal', label: 'Dark Studio', swatch: '#151820' },
                ] as { id: StudioBackdrop; label: string; swatch: string }[]
              ).map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  title={bg.label}
                  aria-label={`Set 3D backdrop to ${bg.label}`}
                  onClick={() => setBackdrop(bg.id)}
                  className={`w-6 h-6 border transition-transform cursor-pointer ${
                    backdrop === bg.id
                      ? 'border-[#D8006C] ring-2 ring-[#D8006C]/35 scale-110'
                      : 'border-[#111318]/25 dark:border-[#FAF8F4]/30'
                  }`}
                  style={{ backgroundColor: bg.swatch }}
                />
              ))}
              <button
                type="button"
                onClick={() => triggerPreset('hero')}
                aria-label="Reset 3D camera"
                title="Reset camera angle"
                className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 border border-[#111318]/20 dark:border-[#FAF8F4]/20 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Maximize className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        )}

        {/* Unobstructed WebGL 3D Canvas (fills 100% of screen in full-screen mode) */}
        <div
          className={`relative w-full bg-[#EFECE4] dark:bg-[#151820] overflow-hidden ${
            isFullZoom ? 'w-full h-full flex-1 min-h-0' : 'h-[410px] sm:h-[520px] lg:h-[600px]'
          }`}
        >
          {webglError ? (
            <div className="w-full h-full flex items-center justify-center p-6 text-center">
              <p className="font-mono-tech text-xs text-[#D8006C] max-w-sm">
                {webglError}
              </p>
            </div>
          ) : (
            <Mockup3DViewport
              ref={viewportRef}
              archetype={profile.archetype}
              dimensions={dimensions}
              productName={product.name}
              sizeLabel={formatMockupDimensions(activeSize, unit)}
              faceArtworks={faceArtworks}
              finish={finish}
              backdrop={backdrop}
              openAmount={openAmount}
              autoRotate={autoRotate}
              cameraPresetSignal={cameraPresetSignal}
              calendarAccentColor={calendarAccentColor}
              isPrecomposedCalendarFront={Boolean(activeSampleId || sourcePhotoUrl)}
              calendarMonthPhotos={isCalendarProduct ? calendarMonthPhotos : undefined}
              artworkOrientation={artworkOrientation}
              sizeId={activeSize.id}
              onWebGLError={setWebglError}
            />
          )}

          {/* Full-Screen Floating Top Bar HUD (mobile / tablet / laptop responsive) */}
          {isFullZoom && (
            <div
              data-testid="fullscreen-top-hud"
              className="pointer-events-none fixed top-0 inset-x-0 z-30 flex items-center justify-between gap-2 px-3 sm:px-5 pt-[max(0.75rem,env(safe-area-inset-top))]"
            >
              <div className="pointer-events-auto flex items-center gap-2 bg-white/88 dark:bg-[#181B22]/88 backdrop-blur-md border border-[#111318]/14 dark:border-[#FAF8F4]/18 px-2.5 sm:px-3.5 py-2 shadow-sm min-w-0 max-w-[54vw] sm:max-w-md">
                <span className="bg-[#111318] text-white font-mono-tech text-[10px] sm:text-xs font-semibold px-2 py-0.5 tabular-nums shrink-0">
                  {product.number}
                </span>
                <span className="font-display font-black text-xs sm:text-sm uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] truncate">
                  {product.name}
                </span>
                <span className="hidden md:inline font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF] truncate shrink-0">
                  · {formatMockupDimensions(activeSize, unit)}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 bg-white/88 dark:bg-[#181B22]/88 backdrop-blur-md border border-[#111318]/14 dark:border-[#FAF8F4]/18 px-2 sm:px-2.5 py-1.5 shadow-sm shrink-0">
                {(
                  [
                    { id: 'studio-paper', label: 'Warm Studio', swatch: '#EFECE4' },
                    { id: 'pure-white', label: 'Clean White', swatch: '#FFFFFF' },
                    { id: 'charcoal', label: 'Dark Studio', swatch: '#151820' },
                  ] as { id: StudioBackdrop; label: string; swatch: string }[]
                ).map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    title={bg.label}
                    aria-label={`Set 3D backdrop to ${bg.label}`}
                    onClick={() => setBackdrop(bg.id)}
                    className={`w-6 h-6 border transition-transform cursor-pointer shrink-0 ${
                      backdrop === bg.id
                        ? 'border-[#D8006C] ring-2 ring-[#D8006C]/35 scale-105'
                        : 'border-[#111318]/25 dark:border-[#FAF8F4]/30'
                    }`}
                    style={{ backgroundColor: bg.swatch }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => triggerPreset('hero')}
                  aria-label="Reset 3D camera"
                  title="Reset camera angle"
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111318]/20 dark:border-[#FAF8F4]/20 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Maximize className="w-3 h-3" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  data-testid="fullscreen-exit-btn"
                  onClick={toggleFullScreen}
                  aria-label="Exit full screen"
                  className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px]"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Exit</span>
                </button>
              </div>
            </div>
          )}

          {/* Side-docked Full Screen + Zoom In/Out controls for all 21 products */}
          <div
            data-testid="mockup-side-zoom-dock"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col bg-white/95 dark:bg-[#181B22]/95 border border-[#111318]/18 dark:border-[#FAF8F4]/20 shadow-sm"
          >
            <button
              type="button"
              data-testid="zoom-to-full-btn"
              onClick={toggleFullScreen}
              title={isFullZoom ? 'Exit full screen (Esc)' : 'Full screen 3D view'}
              aria-label={isFullZoom ? 'Exit full screen' : 'Full screen 3D view'}
              className={`min-w-[44px] min-h-[44px] px-2.5 py-2 flex flex-col items-center justify-center gap-0.5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 font-mono-tech text-[9px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isFullZoom
                  ? 'bg-[#D8006C] text-white'
                  : 'text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C]'
              }`}
            >
              {isFullZoom ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
              <span>{isFullZoom ? 'Exit' : 'Full'}</span>
            </button>
            <button
              type="button"
              data-testid="zoom-in-btn"
              onClick={() => viewportRef.current?.zoomBy(0.8)}
              title="Zoom in"
              aria-label="Zoom in 3D model"
              className="min-w-[44px] min-h-[42px] px-2.5 py-2 flex items-center justify-center border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-testid="zoom-out-btn"
              onClick={() => viewportRef.current?.zoomBy(1.25)}
              title="Zoom out"
              aria-label="Zoom out 3D model"
              className="min-w-[44px] min-h-[42px] px-2.5 py-2 flex items-center justify-center text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          {/* Full-Screen Floating Bottom Control HUD (scrolls horizontally cleanly on mobile, tablet & laptop) */}
          {isFullZoom ? (
            <div
              data-testid="fullscreen-bottom-hud"
              className="pointer-events-none fixed bottom-0 inset-x-0 z-30 flex justify-center px-2 sm:px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <div className="pointer-events-auto max-w-full overflow-x-auto bg-white/90 dark:bg-[#181B22]/90 backdrop-blur-md border border-[#111318]/15 dark:border-[#FAF8F4]/18 px-2 sm:px-3 py-1.5 shadow-lg flex items-center gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1 shrink-0">
                  {cameraButtons.map((cam) => {
                    const isCurrent = activeCameraPreset === cam.id;
                    return (
                      <button
                        key={cam.id}
                        type="button"
                        data-testid={`fs-camera-preset-${cam.id}`}
                        onClick={() => triggerPreset(cam.id)}
                        className={`px-2 sm:px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap shrink-0 min-h-[34px] transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                            : 'bg-white dark:bg-[#181B22] border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C]'
                        }`}
                      >
                        {cam.label}
                      </button>
                    );
                  })}
                </div>

                {profile.supportsOpen && (
                  <div className="flex items-center gap-1 pl-1.5 border-l border-[#111318]/15 dark:border-[#FAF8F4]/18 shrink-0">
                    {isCalendarProduct && (
                      <button
                        type="button"
                        aria-label="Previous 2026 month"
                        onClick={() => {
                          setIsFlippingAllPages(false);
                          const prevM = (activeCalendarMonthIndex + 11) % 12;
                          setOpenAmount(prevM / 11);
                        }}
                        className="p-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <input
                      aria-label={profile.openLabel}
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={openAmount}
                      onChange={(e) => {
                        setIsFlippingAllPages(false);
                        setOpenAmount(Number.parseFloat(e.target.value));
                      }}
                      className="w-16 sm:w-20 accent-[#D8006C] cursor-pointer"
                    />
                    {isCalendarProduct && (
                      <button
                        type="button"
                        aria-label="Next 2026 month"
                        onClick={() => {
                          setIsFlippingAllPages(false);
                          const nextM = (activeCalendarMonthIndex + 1) % 12;
                          setOpenAmount(nextM / 11);
                        }}
                        className="p-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <span className="font-mono-tech text-[10px] tabular-nums text-[#525866] dark:text-[#9CA3AF] w-10 text-right whitespace-nowrap">
                      {isCalendarProduct
                        ? `${activeCalendarMonth.shortName} 26`
                        : `${Math.round(openAmount * 100)}%`}
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-1.5 pl-2 border-l border-[#111318]/15 dark:border-[#FAF8F4]/18 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !autoRotate;
                      setAutoRotate(next);
                      if (!next) triggerPreset('front');
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 min-h-[34px] transition-colors cursor-pointer ${
                      autoRotate
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                    }`}
                  >
                    {autoRotate ? (
                      <Pause className="w-3 h-3" />
                    ) : (
                      <Play className="w-3 h-3" />
                    )}
                    <span>{autoRotate ? 'Spin On' : 'Spin'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSnapshot}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 min-h-[34px] transition-colors cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Save PNG</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Subtle non-blur bottom-left hint in inline mode */
            <div className="pointer-events-none absolute bottom-3 left-3 px-2 py-1 bg-[#111318]/75 text-white font-mono-tech text-[10px] uppercase tracking-[0.12em]">
              Drag to rotate all 6 sides · Scroll to zoom
            </div>
          )}
        </div>

        {/* Bottom Studio Control Dock (inline mode only) */}
        {!isFullZoom && (
          <div className="px-4 py-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F4]/70 dark:bg-[#14171E]">
            {/* 6-Side Camera Angle Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mr-1">
                View
              </span>
              {cameraButtons.map((cam) => {
                const isCurrent = activeCameraPreset === cam.id;
                return (
                  <button
                    key={cam.id}
                    type="button"
                    data-testid={`camera-preset-${cam.id}`}
                    onClick={() => triggerPreset(cam.id)}
                    className={`px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-white dark:bg-[#181B22] border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C]'
                    }`}
                  >
                    {cam.label}
                  </button>
                );
              })}
            </div>

            {/* Open / Explode Slider */}
            {profile.supportsOpen && (
              <div className="flex items-center gap-2 min-w-[180px]">
                <label
                  htmlFor="open-lid-slider"
                  className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#111318] dark:text-[#FAF8F4] whitespace-nowrap"
                >
                  {profile.openLabel}
                </label>
                <input
                  id="open-lid-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={openAmount}
                  onChange={(e) => {
                    setIsFlippingAllPages(false);
                    setOpenAmount(Number.parseFloat(e.target.value));
                  }}
                  className="w-24 sm:w-28 accent-[#D8006C] cursor-pointer"
                />
                <span className="font-mono-tech text-[10px] tabular-nums text-[#525866] dark:text-[#9CA3AF] w-14 text-right whitespace-nowrap">
                  {isCalendarProduct
                    ? `${activeCalendarMonth.shortName} 26`
                    : `${Math.round(openAmount * 100)}%`}
                </span>
              </div>
            )}

            {/* Spin + PNG Snapshot */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="toggle-spin-btn"
                onClick={() => {
                  const next = !autoRotate;
                  setAutoRotate(next);
                  if (!next) {
                    triggerPreset('front');
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  autoRotate
                    ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                    : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                }`}
              >
                {autoRotate ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Play className="w-3 h-3" />
                )}
                <span>{autoRotate ? 'Spin On' : 'Spin'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadSnapshot}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Save PNG</span>
              </button>
            </div>
          </div>
        )}

        {/* Dedicated 2026 12-Month Flip Bar for Table & Wall Calendars (inline mode only) */}
        {!isFullZoom && isCalendarProduct && (
          <div
            data-testid="calendar-2026-flip-bar"
            className="px-4 py-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4] dark:bg-[#151820] space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#D8006C] text-white font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em]">
                  2026 Edition
                </span>
                <span
                  data-testid="calendar-active-month-label"
                  className="font-display font-bold text-sm uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]"
                >
                  {activeCalendarMonth.label} ({String(activeCalendarMonthIndex + 1).padStart(2, '0')} / 12)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  data-testid="calendar-prev-month-btn"
                  aria-label="Previous 2026 month"
                  onClick={() => {
                    setIsFlippingAllPages(false);
                    const prevM = (activeCalendarMonthIndex + 11) % 12;
                    setOpenAmount(prevM / 11);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  data-testid="calendar-next-month-btn"
                  aria-label="Next 2026 month"
                  onClick={() => {
                    setIsFlippingAllPages(false);
                    const nextM = (activeCalendarMonthIndex + 1) % 12;
                    setOpenAmount(nextM / 11);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  data-testid="calendar-active-month-upload-btn"
                  onClick={() => triggerCalendarMonthUpload(activeCalendarMonthIndex)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5 text-[#D8006C]" />
                  <span>
                    {calendarMonthPhotos[activeCalendarMonthIndex]
                      ? `Change ${activeCalendarMonth.shortName}`
                      : `Set ${activeCalendarMonth.shortName} Photo`}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="calendar-flip-all-btn"
                  onClick={() => setIsFlippingAllPages((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    isFlippingAllPages
                      ? 'bg-[#D8006C] text-white border-[#D8006C]'
                      : 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4] hover:bg-[#D8006C] hover:border-[#D8006C]'
                  }`}
                >
                  {isFlippingAllPages ? (
                    <Pause className="w-3 h-3" />
                  ) : (
                    <Play className="w-3 h-3" />
                  )}
                  <span>{isFlippingAllPages ? 'Stop Flip' : 'Flip All 12 Pages'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
              {CALENDAR_2026_MONTHS.map((m) => {
                const isActive = m.index === activeCalendarMonthIndex;
                const hasMonthPhoto = Boolean(calendarMonthPhotos[m.index]);
                return (
                  <button
                    key={m.shortName}
                    type="button"
                    data-testid={`calendar-month-${m.index}`}
                    onClick={() => {
                      setIsFlippingAllPages(false);
                      setOpenAmount(m.index / 11);
                    }}
                    className={`relative py-1.5 border font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#D8006C] text-white border-[#D8006C]'
                        : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/18 hover:border-[#D8006C] hover:text-[#D8006C]'
                    }`}
                  >
                    {m.shortName}
                    {hasMonthPhoto && (
                      <span
                        className={`block w-1.5 h-1.5 mx-auto mt-0.5 rounded-full ${
                          isActive ? 'bg-white' : 'bg-[#00A8E8]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Live All-Sides Panel Strip for instant clarity (inline mode only) */}
        {!isFullZoom && (
          <div
            data-testid="studio-live-face-strip"
            className="px-4 py-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white dark:bg-[#181B22]"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                Side Artwork Preview · Click any panel to focus 3D view
              </span>
              <span className="font-mono-tech text-[10px] text-[#D8006C] font-semibold uppercase">
                {profile.editableFaces.length}{' '}
                {profile.editableFaces.length === 1 ? 'Surface' : 'Sides'}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {profile.editableFaces.map((face) => {
                const cfg = faceArtworks[face.id];
                const isFocused =
                  activeCameraPreset === face.id ||
                  effectiveTargetFace === face.id;
                return (
                  <button
                    key={face.id}
                    type="button"
                    data-testid={`live-face-tile-${face.id}`}
                    onClick={() => {
                      if (!autoBuildSixSides) {
                        setTargetFace(face.id);
                      }
                      triggerPreset(face.id);
                    }}
                    className={`group flex flex-col border text-left transition-colors cursor-pointer overflow-hidden ${
                      isFocused
                        ? 'border-[#D8006C] ring-1 ring-[#D8006C]'
                        : 'border-[#111318]/15 dark:border-[#FAF8F4]/18 hover:border-[#D8006C]'
                    }`}
                  >
                    <div
                      className="w-full h-16 sm:h-20 flex items-center justify-center overflow-hidden border-b border-[#111318]/10 dark:border-[#FAF8F4]/10 p-1"
                      style={{ backgroundColor: cfg.backgroundColor }}
                    >
                      {cfg.imageDataUrl ? (
                        <img
                          src={cfg.imageDataUrl}
                          alt={`${face.label} artwork preview`}
                          className="w-full h-full object-contain contrast-[1.05] saturate-[1.06]"
                        />
                      ) : (
                        <span className="font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[#525866]">
                          Base Colour
                        </span>
                      )}
                    </div>
                    <div className="px-2 py-1 bg-[#FAF8F4] dark:bg-[#14171E] flex items-center justify-between gap-1">
                      <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-[#111318] dark:text-[#FAF8F4] truncate">
                        {face.shortLabel}
                      </span>
                      {cfg.imageDataUrl && (
                        <span
                          className="w-1.5 h-1.5 bg-[#D8006C] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

        {!isFullZoom && (
          <MockupStudioInsights
            product={product}
            spec={spec}
            activeSize={activeSize}
            profile={profile}
            unit={unit}
            finish={finish}
            faceArtworks={faceArtworks}
            hasAnyCustomPhoto={hasAnyCustomPhoto}
            onSelectSize={handleSizeSelect}
            onSelectProduct={handleProductChange}
            onFocusFace={(faceId) => {
              if (!autoBuildSixSides) {
                setTargetFace(faceId);
              }
              triggerPreset(faceId);
            }}
            onDownloadSnapshot={handleDownloadSnapshot}
            onNavigate={onNavigate}
          />
        )}
      </div>

      {/* Right Artwork & Spec Customizer */}
      <div className="lg:col-span-5 xl:col-span-4 space-y-4">
        {/* 01. Product & Standard Size */}
        <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              01 · Box Model &amp; Size
            </span>
            <div className="inline-flex border border-[#111318]/18 dark:border-[#FAF8F4]/20">
              {(['mm', 'in'] as SizeUnit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => onChangeUnit(u)}
                  className={`px-2 py-0.5 font-mono-tech text-[10px] font-semibold uppercase cursor-pointer ${
                    unit === u
                      ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                      : 'text-[#525866] dark:text-[#9CA3AF]'
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="studio-product-select"
              className="block font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1"
            >
              Product Type (21 Available)
            </label>
            <select
              id="studio-product-select"
              value={product.id}
              onChange={(e) => handleProductChange(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#FAF8F4] dark:bg-[#14171E] border border-[#111318]/20 dark:border-[#FAF8F4]/20 font-medium text-sm text-[#111318] dark:text-[#FAF8F4] focus:outline-none focus:border-[#D8006C]"
            >
              {PRODUCT_CATEGORIES.map((category) => (
                <optgroup key={category} label={category}>
                  {PRODUCTS.filter((p) => p.category === category).map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.number} · {item.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {product.id === 'shrink-film' && (
            <div data-testid="shrink-variant-toggle">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                Shrink Format
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-testid="shrink-variant-rolls"
                  onClick={() => handleSizeSelect('pof-12in')}
                  className={`px-2.5 py-2 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                    !isPrintedShrinkSleeveSize(activeSize.id)
                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                      : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                  }`}
                >
                  Clear Film Rolls
                </button>
                <button
                  type="button"
                  data-testid="shrink-variant-printed-sleeve"
                  onClick={() => handleSizeSelect('full-sleeve')}
                  className={`px-2.5 py-2 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                    isPrintedShrinkSleeveSize(activeSize.id)
                      ? 'bg-[#D8006C] text-white border-[#D8006C]'
                      : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                  }`}
                >
                  Printed Shrink Sleeve
                </button>
              </div>
            </div>
          )}

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
              Standard Dimensions
            </div>
            <div className="grid grid-cols-2 gap-2">
              {spec.standardSizes.map((size) => {
                const isSelected = size.id === activeSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => handleSizeSelect(size.id)}
                    className={`text-left px-2.5 py-2 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] opacity-80 truncate">
                      {size.label}
                    </div>
                    <div className="font-mono-tech text-[11px] font-bold tabular-nums truncate">
                      {formatMockupDimensions(size, unit)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 02. Sample 3D Mockups for This Product */}
        <div
          data-testid="sample-3d-mockups-panel"
          className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              02 · Sample 3D Mockups ({productSamples.length})
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF]">
              All 6 Sides Tailored
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {productSamples.map((sample, idx) => {
              const isSelected = activeSampleId === sample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  data-testid={`sample-3d-card-${idx}`}
                  onClick={() => applySampleMockup(sample)}
                  className={`text-left border transition-colors cursor-pointer bg-[#FAF8F4] dark:bg-[#14171E] p-2 flex flex-col gap-2 ${
                    isSelected
                      ? 'border-[#D8006C] ring-2 ring-[#D8006C]/30'
                      : 'border-[#111318]/16 dark:border-[#FAF8F4]/16 hover:border-[#D8006C]'
                  }`}
                >
                  <div
                    className="relative w-full aspect-[4/3] overflow-hidden border border-[#111318]/10"
                    style={{ backgroundColor: sample.boxColor }}
                  >
                    <img
                      src={sample.faces.front}
                      alt={`${sample.title} 3D sample front`}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-1.5 left-1.5 bg-[#111318]/85 text-white font-mono-tech text-[9px] font-semibold uppercase px-1.5 py-0.5">
                      {sample.badge}
                    </span>
                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 bg-[#D8006C] text-white p-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-xs text-[#111318] dark:text-[#FAF8F4] truncate">
                      {sample.title}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF] truncate">
                      {sample.brand}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 03. Upload Your Photo -> Auto-Build 6-Side Mockup OR Per-Face Edit */}
        <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              03 · Add Your Photo (1-Click Full Box)
            </span>
            {hasAnyCustomPhoto && (
              <button
                type="button"
                onClick={handleResetBlank}
                className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF] hover:text-[#D8006C] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {/* Auto 6-Side Composer Mode Toggle */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              data-testid="auto-6-side-mode-btn"
              onClick={() => {
                setAutoBuildSixSides(true);
                setTargetFace('all');
                if (sourcePhotoUrl) {
                  void composeSixSidesFromOnePhoto(
                    sourcePhotoUrl,
                    product.id,
                    profile.archetype,
                    product.name,
                    formatMockupDimensions(activeSize, unit),
                    dimensions,
                    artworkOrientation,
                  );
                }
              }}
              className={`px-2.5 py-2 border text-left transition-colors cursor-pointer ${
                autoBuildSixSides && effectiveTargetFace === 'all'
                  ? 'bg-[#D8006C] text-white border-[#D8006C]'
                  : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
              }`}
            >
              <div className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em]">
                <Sparkles className="w-3 h-3" />
                <span>Auto 6-Side Wrap</span>
              </div>
              <div className="text-[10px] opacity-85 leading-tight mt-0.5">
                1 photo builds Front, Back, Sides, Top &amp; Base
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setAutoBuildSixSides(false);
                if (effectiveTargetFace === 'all') {
                  setTargetFace(validFaceIds[0] ?? 'front');
                }
              }}
              className={`px-2.5 py-2 border text-left transition-colors cursor-pointer ${
                !autoBuildSixSides || effectiveTargetFace !== 'all'
                  ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                  : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
              }`}
            >
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em]">
                Single Face Edit
              </div>
              <div className="text-[10px] opacity-85 leading-tight mt-0.5">
                Customize Front, Back, Left, Right, Top or Base
              </div>
            </button>
          </div>

          {/* Artwork Orientation Switch (Horizontal / Vertical) */}
          <div data-testid="artwork-orientation-control">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                Artwork Orientation
              </span>
              <span className="font-mono-tech text-[10px] font-semibold uppercase text-[#D8006C]">
                {artworkOrientation === 'horizontal' ? 'Landscape' : 'Portrait'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-testid="artwork-orientation-horizontal"
                aria-pressed={artworkOrientation === 'horizontal'}
                onClick={() => handleOrientationChange('horizontal')}
                className={`inline-flex items-center justify-center gap-2 px-3 py-2 border font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  artworkOrientation === 'horizontal'
                    ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                    : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                }`}
              >
                <svg
                  className="w-4 h-3.5 shrink-0"
                  viewBox="0 0 18 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="1"
                    y="2"
                    width="16"
                    height="10"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
                <span>Horizontal</span>
              </button>

              <button
                type="button"
                data-testid="artwork-orientation-vertical"
                aria-pressed={artworkOrientation === 'vertical'}
                onClick={() => handleOrientationChange('vertical')}
                className={`inline-flex items-center justify-center gap-2 px-3 py-2 border font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  artworkOrientation === 'vertical'
                    ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                    : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                }`}
              >
                <svg
                  className="w-3.5 h-4 shrink-0"
                  viewBox="0 0 14 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="1"
                    width="10"
                    height="16"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
                <span>Vertical</span>
              </button>
            </div>
          </div>

          {/* 6-Side Face Pills */}
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
              Target Panel ({validFaceIds.length} Faces)
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTargetFace('all');
                  setAutoBuildSixSides(true);
                }}
                className={`px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                  effectiveTargetFace === 'all'
                    ? 'bg-[#D8006C] text-white border-[#D8006C]'
                    : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                }`}
              >
                All 6 Sides (Auto)
              </button>
              {profile.editableFaces.map((face) => {
                const active = effectiveTargetFace === face.id;
                const hasPhoto = Boolean(faceArtworks[face.id].imageDataUrl);
                return (
                  <button
                    key={face.id}
                    type="button"
                    data-testid={`face-pill-${face.id}`}
                    onClick={() => {
                      setAutoBuildSixSides(false);
                      setTargetFace(face.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                    }`}
                  >
                    {hasPhoto && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#00A8E8]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{face.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Drag & Drop Photo Upload Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingFile(true);
            }}
            onDragLeave={() => setIsDraggingFile(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDraggingFile(false);
              if (e.dataTransfer.files?.length) {
                readFilesAndApply(e.dataTransfer.files);
              }
            }}
            className={`border-2 border-dashed p-4 text-center transition-colors ${
              isDraggingFile
                ? 'border-[#D8006C] bg-[#D8006C]/10'
                : 'border-[#111318]/25 dark:border-[#FAF8F4]/25 bg-[#FAF8F4]/80 dark:bg-[#14171E]'
            }`}
          >
            <input
              ref={fileInputRef}
              id="mockup-3d-photo-upload"
              data-testid="mockup-3d-photo-upload"
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => {
                if (e.target.files?.length) {
                  readFilesAndApply(e.target.files);
                  e.target.value = '';
                }
              }}
            />
            <Upload className="w-5 h-5 mx-auto text-[#D8006C]" aria-hidden="true" />
            <p className="mt-1.5 text-xs font-semibold text-[#111318] dark:text-[#FAF8F4]">
              {isComposingWrap
                ? 'Adjusting photo to Front, Back, Sides, Top & Bottom…'
                : isCalendarProduct
                  ? 'Upload 1 photo for cover, or drop up to 12 for Jan–Dec'
                  : 'Upload 1 photo — builds all 6 box sides automatically'}
            </p>
            <p className="mt-0.5 font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
              {autoBuildSixSides && effectiveTargetFace === 'all'
                ? 'Auto-matches brand colors, Back specs, Barcode, Sides, Top & Bottom'
                : `Applying directly to: ${
                    profile.editableFaces.find((f) => f.id === effectiveTargetFace)
                      ?.label ?? 'Front'
                  }`}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Choose Photo</span>
              </button>
              {product.image && (
                <button
                  type="button"
                  data-testid="apply-original-photo-btn"
                  onClick={handleApplyOriginalProductPhoto}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111318]/25 dark:border-[#FAF8F4]/25 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D8006C]" />
                  <span>Use Original Photo</span>
                </button>
              )}
              {activeConfig.imageDataUrl && effectiveTargetFace !== 'all' && (
                <button
                  type="button"
                  onClick={() =>
                    updateFaces((cfg) => ({ ...cfg, imageDataUrl: null }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-2 border border-[#111318]/20 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Face</span>
                </button>
              )}
            </div>
          </div>

          {/* 12 Monthly Photos Picker for Table & Wall Calendars */}
          {isCalendarProduct && (
            <div
              data-testid="calendar-12-photos-panel"
              className="pt-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 space-y-2.5"
            >
              <input
                ref={calendarMultiFileInputRef}
                data-testid="calendar-12-photos-multi-input"
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    readCalendarMultiFiles(e.target.files);
                    e.target.value = '';
                  }
                }}
              />
              <input
                ref={calendarMonthFileInputRef}
                data-testid="calendar-month-single-input"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    readSingleCalendarMonthFile(
                      e.target.files,
                      pendingCalendarMonthRef.current,
                    );
                    e.target.value = '';
                  }
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#111318] dark:text-[#FAF8F4]">
                    12 Monthly Photos (Jan – Dec 2026)
                  </div>
                  <div className="font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
                    {customMonthPhotosCount} / 12 months custom · Click any month to add a unique photo
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-testid="calendar-upload-all-12-btn"
                    onClick={() => calendarMultiFileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#111318] hover:bg-[#D8006C] text-white dark:bg-[#FAF8F4] dark:text-[#111318] dark:hover:bg-[#D8006C] dark:hover:text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload 1–12</span>
                  </button>
                  {customMonthPhotosCount > 0 && (
                    <button
                      type="button"
                      data-testid="calendar-clear-all-12-btn"
                      onClick={() => setCalendarMonthPhotos(Array(12).fill(null))}
                      className="inline-flex items-center gap-1 px-2 py-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#525866] dark:text-[#9CA3AF] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Reset 12</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {CALENDAR_2026_MONTHS.map((m) => {
                  const monthUrl = calendarMonthPhotos[m.index];
                  const isActiveMonth = m.index === activeCalendarMonthIndex;
                  const monthNum = String(m.index + 1).padStart(2, '0');
                  return (
                    <div
                      key={m.shortName}
                      data-testid={`calendar-month-slot-${m.index}`}
                      className={`border flex flex-col overflow-hidden transition-colors ${
                        isActiveMonth
                          ? 'border-[#D8006C] ring-1 ring-[#D8006C]'
                          : 'border-[#111318]/16 dark:border-[#FAF8F4]/18 hover:border-[#D8006C]'
                      } bg-[#FAF8F4] dark:bg-[#14171E]`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setIsFlippingAllPages(false);
                          setOpenAmount(m.index / 11);
                          if (!monthUrl) {
                            triggerCalendarMonthUpload(m.index);
                          }
                        }}
                        className="relative w-full aspect-[4/3] flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-[#181B22] cursor-pointer"
                        title={
                          monthUrl
                            ? `Jump to ${m.label} on 3D preview`
                            : `Upload photo for ${m.label}`
                        }
                      >
                        {monthUrl ? (
                          <img
                            src={monthUrl}
                            alt={`${m.label} custom calendar photo`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="inline-flex flex-col items-center gap-0.5 text-[#525866] dark:text-[#9CA3AF]">
                            <ImagePlus className="w-4 h-4 text-[#D8006C]" />
                            <span className="font-mono-tech text-[9px] uppercase">
                              Add
                            </span>
                          </span>
                        )}
                      </button>

                      <div className="px-1.5 py-1 flex items-center justify-between gap-1 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10">
                        <button
                          type="button"
                          data-testid={`calendar-month-pick-${m.index}`}
                          onClick={() => triggerCalendarMonthUpload(m.index)}
                          className="font-mono-tech text-[9px] font-bold uppercase text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] truncate cursor-pointer text-left"
                          title={`Choose photo for ${m.label}`}
                        >
                          {monthNum}·{m.shortName}
                        </button>
                        {monthUrl ? (
                          <button
                            type="button"
                            data-testid={`calendar-month-clear-${m.index}`}
                            aria-label={`Remove photo for ${m.label}`}
                            onClick={() =>
                              setCalendarMonthPhotos((prev) => {
                                const next = [...prev];
                                next[m.index] = null;
                                return next;
                              })
                            }
                            className="text-[#525866] hover:text-[#D8006C] cursor-pointer p-0.5 shrink-0"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Upload photo for ${m.label}`}
                            onClick={() => triggerCalendarMonthUpload(m.index)}
                            className="text-[#D8006C] cursor-pointer p-0.5 shrink-0"
                          >
                            <Upload className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6-Side Generated Faces Preview Strip (shown after custom upload or anytime user wants to inspect each panel) */}
          {uploadedPhotos.length > 0 && (
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                Your Uploaded Photos
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {uploadedPhotos.map((item) => {
                  const isActive =
                    sourcePhotoUrl === item.dataUrl ||
                    activeConfig.imageDataUrl === item.dataUrl;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={`Apply ${item.name}`}
                      onClick={() => applyPhotoDataUrl(item.dataUrl)}
                      className={`relative aspect-square overflow-hidden border bg-[#F4F2EC] dark:bg-[#14171E] cursor-pointer ${
                        isActive
                          ? 'border-[#D8006C] ring-2 ring-[#D8006C]/35'
                          : 'border-[#111318]/18 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                      }`}
                    >
                      <img
                        src={item.dataUrl}
                        alt={item.name}
                        className="w-full h-full object-contain p-1 contrast-[1.05] saturate-[1.06]"
                      />
                      {isActive && (
                        <span className="absolute top-1 right-1 bg-[#D8006C] text-white p-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Photo Fit, Scale & Offset Controls */}
          {activeConfig.imageDataUrl && (
            <div className="pt-2 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex border border-[#111318]/18 dark:border-[#FAF8F4]/20">
                  {(['cover', 'contain'] as const).map((fitMode) => (
                    <button
                      key={fitMode}
                      type="button"
                      onClick={() =>
                        updateFaces((cfg) => ({ ...cfg, fit: fitMode }))
                      }
                      className={`px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase cursor-pointer ${
                        activeConfig.fit === fitMode
                          ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                          : 'text-[#525866] dark:text-[#9CA3AF]'
                      }`}
                    >
                      {fitMode === 'cover' ? 'Fill' : 'Fit'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    updateFaces((cfg) => ({
                      ...cfg,
                      rotationDeg: (cfg.rotationDeg + 90) % 360,
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#111318]/18 dark:border-[#FAF8F4]/20 font-mono-tech text-[10px] font-semibold uppercase text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Rotate 90°</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono-tech">
                <label className="space-y-1">
                  <span className="block text-[#525866] dark:text-[#9CA3AF]">
                    Zoom ({activeConfig.scale.toFixed(1)}×)
                  </span>
                  <input
                    type="range"
                    min={0.4}
                    max={2.4}
                    step={0.05}
                    value={activeConfig.scale}
                    onChange={(e) => {
                      const val = Number.parseFloat(e.target.value);
                      updateFaces((cfg) => ({ ...cfg, scale: val }));
                    }}
                    className="w-full accent-[#D8006C] cursor-pointer"
                  />
                </label>

                <label className="space-y-1">
                  <span className="block text-[#525866] dark:text-[#9CA3AF]">
                    Pos X
                  </span>
                  <input
                    type="range"
                    min={-0.8}
                    max={0.8}
                    step={0.05}
                    value={activeConfig.offsetX}
                    onChange={(e) => {
                      const val = Number.parseFloat(e.target.value);
                      updateFaces((cfg) => ({ ...cfg, offsetX: val }));
                    }}
                    className="w-full accent-[#D8006C] cursor-pointer"
                  />
                </label>

                <label className="space-y-1">
                  <span className="block text-[#525866] dark:text-[#9CA3AF]">
                    Pos Y
                  </span>
                  <input
                    type="range"
                    min={-0.8}
                    max={0.8}
                    step={0.05}
                    value={activeConfig.offsetY}
                    onChange={(e) => {
                      const val = Number.parseFloat(e.target.value);
                      updateFaces((cfg) => ({ ...cfg, offsetY: val }));
                    }}
                    className="w-full accent-[#D8006C] cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* 04. Box Base Color & Lamination Finish */}
        <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              04 · Material &amp; Finish
            </span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
              <Layers className="w-3 h-3" />
              <span>{activeSize.material}</span>
            </span>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
              Base Box Colour
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {BOX_COLOR_SWATCHES.map((swatch) => {
                const isSelected =
                  activeConfig.backgroundColor.toLowerCase() ===
                  swatch.hex.toLowerCase();
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    title={swatch.name}
                    aria-label={`Set box colour to ${swatch.name}`}
                    onClick={() =>
                      updateFaces((cfg) => ({
                        ...cfg,
                        backgroundColor: swatch.hex,
                      }))
                    }
                    className={`w-7 h-7 border cursor-pointer transition-transform ${
                      isSelected
                        ? 'border-[#D8006C] ring-2 ring-[#D8006C]/35 scale-110'
                        : 'border-[#111318]/25 dark:border-[#FAF8F4]/25'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}

              <label
                title="Custom colour"
                className="w-7 h-7 border border-[#111318]/25 dark:border-[#FAF8F4]/25 overflow-hidden cursor-pointer flex items-center justify-center bg-[#FAF8F4]"
              >
                <input
                  type="color"
                  aria-label="Pick custom box colour"
                  value={activeConfig.backgroundColor}
                  onChange={(e) => {
                    const hex = e.target.value;
                    updateFaces((cfg) => ({ ...cfg, backgroundColor: hex }));
                  }}
                  className="w-10 h-10 -m-1 cursor-pointer border-0 p-0"
                />
              </label>
            </div>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
              Print Lamination / Surface
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MATERIAL_FINISHES.map((mat) => {
                const active = finish === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setFinish(mat.id)}
                    className={`text-left px-2.5 py-2 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em]">
                      {mat.label}
                    </div>
                    <div className="text-[10px] opacity-75 truncate">
                      {mat.spec}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onNavigate(
                '/contact',
                formatOrderSummaryFor3D(
                  product.id,
                  activeSize.id,
                  unit,
                  finish,
                  hasAnyCustomPhoto,
                ),
              )
            }
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            <span>Order Physical Sample / Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
