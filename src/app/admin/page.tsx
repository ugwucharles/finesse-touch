"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { AdminMealItem } from "@/app/api/admin/meals/route";

export default function AdminMealsPage() {
  const [pin, setPin] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Meals data
  const [meals, setMeals] = useState<AdminMealItem[]>([]);
  const [isLoadingMeals, setIsLoadingMeals] = useState(false);
  const [loadError, setLoadError] = useState("");

  // Filters
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [onlyOverridden, setOnlyOverridden] = useState(false);

  // Upload state per meal: mealId -> { file, previewUrl, isUploading, directUrl, showUrlInput }
  const [uploadStates, setUploadStates] = useState<
    Record<
      string,
      {
        file?: File;
        previewUrl?: string;
        isUploading?: boolean;
        directUrl?: string;
        showUrlInput?: boolean;
        error?: string;
      }
    >
  >({});

  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Check saved PIN on mount
  useEffect(() => {
    const savedPin = localStorage.getItem("finesse_admin_pin");
    if (savedPin) {
      setPin(savedPin);
      validatePin(savedPin);
    } else {
      setIsCheckingAuth(false);
    }
  }, []);

  const showNotification = (message: string, type: "success" | "error" = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 4000);
  };

  const validatePin = async (inputPin: string) => {
    setAuthError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: inputPin }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthorized(true);
        localStorage.setItem("finesse_admin_pin", inputPin);
        fetchMeals(inputPin);
      } else {
        setAuthError(data.error || "Incorrect PIN");
        setIsAuthorized(false);
      }
    } catch {
      setAuthError("Failed to connect to authentication server.");
      setIsAuthorized(false);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const fetchMeals = async (validPin?: string) => {
    const activePin = validPin || pin || localStorage.getItem("finesse_admin_pin") || "";
    setIsLoadingMeals(true);
    setLoadError("");
    try {
      const res = await fetch("/api/admin/meals", {
        headers: {
          "x-admin-pin": activePin,
        },
      });
      const data = await res.json();
      if (data.success) {
        setMeals(data.meals);
      } else {
        setLoadError(data.error || "Failed to load meals list.");
        if (res.status === 401) {
          setIsAuthorized(false);
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Network error";
      setLoadError(msg);
    } finally {
      setIsLoadingMeals(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("finesse_admin_pin");
    setIsAuthorized(false);
    setPin("");
  };

  // Category list derived from meals
  const categories = useMemo(() => {
    const set = new Set<string>();
    meals.forEach((m) => {
      if (m.categoryName) set.add(m.categoryName);
    });
    return ["all", ...Array.from(set).sort()];
  }, [meals]);

  // Filtered meals
  const filteredMeals = useMemo(() => {
    return meals.filter((meal) => {
      if (categoryFilter !== "all" && meal.categoryName !== categoryFilter) {
        return false;
      }
      if (onlyOverridden && !meal.hasOverride) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        const matchesName = meal.name.toLowerCase().includes(q);
        const matchesDesc = (meal.description || "").toLowerCase().includes(q);
        const matchesCat = meal.categoryName.toLowerCase().includes(q);
        const matchesId = meal.id.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat && !matchesId) {
          return false;
        }
      }
      return true;
    });
  }, [meals, categoryFilter, onlyOverridden, search]);

  const handleFileChange = (mealId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setUploadStates((prev) => ({
      ...prev,
      [mealId]: {
        ...prev[mealId],
        file,
        previewUrl,
        error: undefined,
      },
    }));
  };

  const handleUploadFile = async (meal: AdminMealItem) => {
    const state = uploadStates[meal.id];
    if (!state?.file) return;

    setUploadStates((prev) => ({
      ...prev,
      [meal.id]: { ...prev[meal.id], isUploading: true, error: undefined },
    }));

    try {
      const activePin = pin || localStorage.getItem("finesse_admin_pin") || "";
      const formData = new FormData();
      formData.append("mealId", meal.id);
      formData.append("file", state.file);

      const res = await fetch("/api/admin/meals/upload", {
        method: "POST",
        headers: {
          "x-admin-pin": activePin,
        },
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.imageUrl) {
        // Update meal in state
        setMeals((prev) =>
          prev.map((m) =>
            m.id === meal.id
              ? { ...m, currentImageUrl: data.imageUrl, hasOverride: true }
              : m
          )
        );
        // Clear local upload state
        setUploadStates((prev) => ({
          ...prev,
          [meal.id]: { isUploading: false },
        }));
        showNotification(`Updated picture for "${meal.name}"!`);
      } else {
        setUploadStates((prev) => ({
          ...prev,
          [meal.id]: {
            ...prev[meal.id],
            isUploading: false,
            error: data.error || "Failed to upload image",
          },
        }));
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      setUploadStates((prev) => ({
        ...prev,
        [meal.id]: {
          ...prev[meal.id],
          isUploading: false,
          error: msg,
        },
      }));
    }
  };

  const handleSaveDirectUrl = async (meal: AdminMealItem) => {
    const state = uploadStates[meal.id];
    const url = state?.directUrl?.trim();
    if (!url) return;

    setUploadStates((prev) => ({
      ...prev,
      [meal.id]: { ...prev[meal.id], isUploading: true, error: undefined },
    }));

    try {
      const activePin = pin || localStorage.getItem("finesse_admin_pin") || "";
      const formData = new FormData();
      formData.append("mealId", meal.id);
      formData.append("imageUrl", url);

      const res = await fetch("/api/admin/meals/upload", {
        method: "POST",
        headers: {
          "x-admin-pin": activePin,
        },
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.imageUrl) {
        setMeals((prev) =>
          prev.map((m) =>
            m.id === meal.id
              ? { ...m, currentImageUrl: data.imageUrl, hasOverride: true }
              : m
          )
        );
        setUploadStates((prev) => ({
          ...prev,
          [meal.id]: { isUploading: false, showUrlInput: false },
        }));
        showNotification(`Updated picture URL for "${meal.name}"!`);
      } else {
        setUploadStates((prev) => ({
          ...prev,
          [meal.id]: {
            ...prev[meal.id],
            isUploading: false,
            error: data.error || "Failed to save URL",
          },
        }));
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Error saving URL";
      setUploadStates((prev) => ({
        ...prev,
        [meal.id]: {
          ...prev[meal.id],
          isUploading: false,
          error: msg,
        },
      }));
    }
  };

  const handleResetOverride = async (meal: AdminMealItem) => {
    if (!confirm(`Revert "${meal.name}" back to its default original photo?`)) {
      return;
    }

    try {
      const activePin = pin || localStorage.getItem("finesse_admin_pin") || "";
      const res = await fetch("/api/admin/meals/upload", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": activePin,
        },
        body: JSON.stringify({ mealId: meal.id }),
      });

      const data = await res.json();
      if (data.success) {
        setMeals((prev) =>
          prev.map((m) =>
            m.id === meal.id
              ? { ...m, currentImageUrl: m.defaultImageUrl, hasOverride: false }
              : m
          )
        );
        showNotification(`Reverted "${meal.name}" to default.`);
      }
    } catch {
      showNotification("Failed to reset image override", "error");
    }
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center p-4">
        <div className="text-amber-400 font-semibold flex items-center gap-2">
          <span className="w-5 h-5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
          Loading Photo Manager...
        </div>
      </div>
    );
  }

  // PIN Access Wall
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-950 via-stone-900 to-stone-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-stone-900/90 border border-stone-800 rounded-3xl p-8 shadow-2xl backdrop-blur-md">
          <div className="text-center space-y-2 mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-2xl mb-2">
              📸
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Finesse Touch
            </h1>
            <p className="text-sm text-stone-400">
              Dish Photo & Menu Image Manager
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              validatePin(pin);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">
                Enter Admin PIN
              </label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter PIN (e.g. finesse2026)"
                autoFocus
                className="w-full px-4 py-3 bg-stone-800/80 border border-stone-700 rounded-xl text-white placeholder-stone-500 text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
              />
            </div>

            {authError && (
              <p className="text-rose-400 text-xs text-center font-medium bg-rose-500/10 border border-rose-500/20 py-2 rounded-lg">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
            >
              Unlock Photo Manager
            </button>

            <p className="text-center text-[11px] text-stone-500 pt-2">
              Default internal access PIN is <code className="text-amber-400">finesse2026</code>
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 pb-20">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-2xl border text-sm font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-200 ${
            notification.type === "success"
              ? "bg-emerald-950/90 text-emerald-200 border-emerald-500/30"
              : "bg-rose-950/90 text-rose-200 border-rose-500/30"
          }`}
        >
          <span>{notification.type === "success" ? "✓" : "⚠️"}</span>
          <span>{notification.message}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-stone-900/80 border-b border-stone-800 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🍲</span>
            <div>
              <h1 className="text-lg font-black text-white flex items-center gap-2">
                Finesse Touch — Meal Photo Manager
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Cloud Live
                </span>
              </h1>
              <p className="text-xs text-stone-400">
                Upload or change any dish picture anytime without writing code
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/menu"
              target="_blank"
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 font-medium transition-colors"
            >
              Open Live Menu ↗
            </Link>
            <Link
              href="/catering"
              target="_blank"
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 font-medium transition-colors"
            >
              Open Live Catering ↗
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-medium border border-rose-500/20 transition-colors cursor-pointer"
            >
              Lock
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        {/* Search & Filters */}
        <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-96">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by dish name, category, or ID..."
                className="w-full pl-9 pr-4 py-2.5 bg-stone-800/90 border border-stone-700 rounded-xl text-sm text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <span className="absolute left-3 top-3 text-stone-400 text-sm">
                🔍
              </span>
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-white text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <label className="flex items-center gap-2 text-xs text-stone-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyOverridden}
                  onChange={(e) => setOnlyOverridden(e.target.checked)}
                  className="w-4 h-4 rounded border-stone-700 text-amber-500 focus:ring-amber-500 bg-stone-800"
                />
                Show custom photos only
              </label>

              <button
                onClick={() => fetchMeals()}
                disabled={isLoadingMeals}
                className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <span className={isLoadingMeals ? "animate-spin" : ""}>🔄</span>
                Refresh
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition-all cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20"
                    : "bg-stone-800/80 text-stone-400 hover:text-stone-200 hover:bg-stone-800"
                }`}
              >
                {cat === "all" ? "All Categories" : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500 pt-1 border-t border-stone-800/60">
            <span>
              Showing {filteredMeals.length} of {meals.length} total dishes
            </span>
            <span>
              {meals.filter((m) => m.hasOverride).length} dishes using custom uploaded cloud images
            </span>
          </div>
        </div>

        {/* Loading / Error States */}
        {isLoadingMeals && meals.length === 0 && (
          <div className="py-20 text-center text-stone-400 space-y-2">
            <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-medium">Fetching catalog dishes...</p>
          </div>
        )}

        {loadError && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-2xl text-sm text-center mb-6">
            {loadError}
          </div>
        )}

        {/* Meals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMeals.map((meal) => {
            const state = uploadStates[meal.id] || {};
            const displayImage = state.previewUrl || meal.currentImageUrl;

            return (
              <div
                key={meal.id}
                className={`bg-stone-900 border rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 ${
                  meal.hasOverride
                    ? "border-emerald-500/30 shadow-lg shadow-emerald-950/20"
                    : "border-stone-800 hover:border-stone-700"
                }`}
              >
                <div className="space-y-3">
                  {/* Category & Status Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                        meal.source === "menu"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      }`}
                    >
                      {meal.source === "menu" ? "Takeout Menu" : "Catering"}
                    </span>

                    {meal.hasOverride ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Custom Image
                      </span>
                    ) : (
                      <span className="text-[10px] text-stone-500">
                        Default Photo
                      </span>
                    )}
                  </div>

                  {/* Image Display */}
                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-stone-800 border border-stone-800 group">
                    {displayImage ? (
                      <Image
                        src={displayImage}
                        alt={meal.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-600 text-sm">
                        No image available
                      </div>
                    )}

                    {state.previewUrl && (
                      <div className="absolute top-2 left-2 bg-amber-500 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded shadow">
                        PREVIEW (Unsaved)
                      </div>
                    )}
                  </div>

                  {/* Meal Info */}
                  <div>
                    <h3 className="text-base font-bold text-white line-clamp-1">
                      {meal.name}
                    </h3>
                    <p className="text-[11px] text-amber-400/90 font-medium">
                      {meal.categoryName}
                    </p>
                    {meal.description && (
                      <p className="text-xs text-stone-400 line-clamp-2 mt-1 leading-relaxed">
                        {meal.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Upload & Action Controls */}
                <div className="mt-4 pt-3 border-t border-stone-800/80 space-y-2">
                  {state.error && (
                    <p className="text-[11px] text-rose-400 font-medium">
                      {state.error}
                    </p>
                  )}

                  {/* If user selected a local file */}
                  {state.file ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUploadFile(meal)}
                        disabled={state.isUploading}
                        className="flex-1 py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow"
                      >
                        {state.isUploading ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                            Publishing...
                          </>
                        ) : (
                          "✓ Save & Make Live"
                        )}
                      </button>

                      <button
                        onClick={() =>
                          setUploadStates((prev) => ({
                            ...prev,
                            [meal.id]: {},
                          }))
                        }
                        disabled={state.isUploading}
                        className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : state.showUrlInput ? (
                    /* Paste URL Mode */
                    <div className="space-y-2">
                      <div className="flex gap-1.5">
                        <input
                          type="url"
                          placeholder="https://.../image.jpg"
                          value={state.directUrl || ""}
                          onChange={(e) =>
                            setUploadStates((prev) => ({
                              ...prev,
                              [meal.id]: {
                                ...prev[meal.id],
                                directUrl: e.target.value,
                              },
                            }))
                          }
                          className="flex-1 px-3 py-1.5 bg-stone-800 border border-stone-700 rounded-lg text-xs text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                        <button
                          onClick={() => handleSaveDirectUrl(meal)}
                          disabled={state.isUploading || !state.directUrl?.trim()}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-lg text-xs cursor-pointer disabled:opacity-50"
                        >
                          {state.isUploading ? "..." : "Save"}
                        </button>
                      </div>
                      <button
                        onClick={() =>
                          setUploadStates((prev) => ({
                            ...prev,
                            [meal.id]: { ...prev[meal.id], showUrlInput: false },
                          }))
                        }
                        className="text-[11px] text-stone-500 hover:text-stone-300"
                      >
                        ← Back to file upload
                      </button>
                    </div>
                  ) : (
                    /* Default Choice: File picker or toggle URL */
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <label className="flex-1 py-2 px-3 bg-stone-800 hover:bg-stone-700 text-white rounded-xl text-xs font-semibold text-center cursor-pointer transition-colors border border-stone-700 flex items-center justify-center gap-1.5">
                          <span>📁</span> Choose Photo
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            onChange={(e) => handleFileChange(meal.id, e)}
                            className="hidden"
                          />
                        </label>

                        {meal.hasOverride && (
                          <button
                            onClick={() => handleResetOverride(meal)}
                            title="Revert to original default photo"
                            className="px-2.5 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 rounded-xl text-xs border border-rose-500/20 transition-colors cursor-pointer"
                          >
                            Reset
                          </button>
                        )}
                      </div>

                      <button
                        onClick={() =>
                          setUploadStates((prev) => ({
                            ...prev,
                            [meal.id]: { ...prev[meal.id], showUrlInput: true },
                          }))
                        }
                        className="text-[11px] text-stone-500 hover:text-amber-400 transition-colors block w-full text-center"
                      >
                        or paste direct image URL
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredMeals.length === 0 && !isLoadingMeals && (
          <div className="text-center py-20 text-stone-500 space-y-2">
            <p className="text-2xl">🍽️</p>
            <p className="text-sm font-medium">No dishes match your filter.</p>
            <button
              onClick={() => {
                setSearch("");
                setCategoryFilter("all");
                setOnlyOverridden(false);
              }}
              className="text-xs text-amber-400 underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
