---
title: "Copernicus Browser Now Supports Simplified Chinese"
description: "Introducing the newly launched Simplified Chinese interface of Copernicus Browser—the EU's open web platform for exploring Sentinel satellite imagery—and sharing my contribution to its complete Chinese localization."
pubDate: 2026-12-18
category: "Open Source"
tags: ["Copernicus", "Remote Sensing", "GIS", "Sentinel", "Localization"]
image: /assets/blogs/copernicus-browser-zh/cover.png
---

# Copernicus Browser Now Supports Simplified Chinese

A piece of good news for anyone working with remote sensing, GIS, or Earth observation: **Copernicus Browser now officially supports Simplified Chinese (`简体中文`)**, and I had the opportunity to contribute the complete Chinese translation for this release.

Seeing the localized interface go live on [browser.dataspace.copernicus.eu](https://browser.dataspace.copernicus.eu/) is genuinely rewarding—especially knowing it lowers the barrier for Chinese-speaking students, researchers, and enthusiasts exploring satellite imagery for the first time.

## What Is Copernicus Browser?

**Copernicus Browser** is the official web-based Earth observation data viewer provided by the European Union's **Copernicus** program (Copernicus Data Space Ecosystem).

Instead of downloading gigabytes of raw satellite granules and setting up local preprocessing pipelines before you can even inspect a region, Copernicus Browser lets you browse, filter, visualize, and export global satellite imagery directly inside your browser.

## What Can You Do with It?

Copernicus Browser brings together major European Earth observation archives in one interactive workspace:

- **Explore global satellite imagery**: Pan and zoom across any region on Earth to inspect terrain, urban expansion, vegetation, water bodies, and environmental changes.
- **Access multi-mission satellite data**: Browse archives from **Sentinel-1** (SAR), **Sentinel-2** (multispectral optical), **Sentinel-3**, **Sentinel-5P**, and **Sentinel-6**, alongside Copernicus Contributing Missions (optical, SAR, and DEM), the Copernicus Land Monitoring Service (CLMS), and global Sentinel-1 / Sentinel-2 mosaics.
- **Filter imagery by time**: Pick specific dates or date ranges, set cloud-coverage thresholds, and compare the same area across different seasons or years to track surface dynamics.
- **Switch band combinations and visualizations**: Apply true-color composites, false-color vegetation views, moisture/water indices, or custom rendering scripts to highlight different physical properties of the surface.
- **Download historical imagery and tiles**: Export Sentinel historical observations and image tiles directly for downstream GIS mapping, remote-sensing analysis, or machine-learning workflows.

## Bringing Full Chinese Support to the Interface

Previously, newcomers to remote sensing or GIS often had to navigate dense domain terminology—such as atmospheric correction levels (`L1C` / `L2A`), band composites, cloud masks, and mission collections—exclusively in English or European languages.

As part of this update, I completed the full Simplified Chinese translation across Copernicus Browser's interface, covering navigation tabs, search and date filters, dataset menus, visualization panels, onboarding guides, and tool controls.

![Simplified Chinese option in the Copernicus Browser language selector](/assets/blogs/copernicus-browser-zh/language-selector.png)

Now, clicking the language menu in the top-left corner lets you switch directly to **简体中文**, making day-to-day browsing, classroom demos, and introductory remote-sensing exploration much smoother.

## How to Try It

1. Open [Copernicus Browser](https://browser.dataspace.copernicus.eu/) in your browser.
2. Click the language switcher in the top-left corner and select **简体中文** (`ZH`).
3. Zoom in on the map or search for a city or region of interest, choose a dataset such as **Sentinel-2 L2A**, pick a date, and explore different visualizations.

If you are interested in remote sensing, satellite imagery, or Earth observation, give it a try!
