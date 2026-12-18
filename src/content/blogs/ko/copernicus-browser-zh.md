---
title: "Copernicus Browser가 이제 간체 중국어를 지원합니다"
description: "유럽연합 코페르니쿠스 프로그램의 웹 기반 위성 영상 탐색 도구인 Copernicus Browser에 간체 중국어 UI가 정식 출시되었습니다. 주요 기능과 전체 중국어 번역 기여 경험을 소개합니다."
pubDate: 2026-12-18
category: "오픈소스"
tags: ["Copernicus", "원격탐사", "GIS", "Sentinel", "현지화"]
image: /assets/blogs/copernicus-browser-zh/cover.png
---

# Copernicus Browser가 이제 간체 중국어를 지원합니다

원격탐사, GIS 또는 지구 관측에 관심 있는 분들께 반가운 소식을 전합니다. **Copernicus Browser가 이제 간체 중국어(`简体中文`) 인터페이스를 공식 지원합니다!** 저는 이번 릴리스에서 Copernicus Browser의 전체 중국어 번역 작업에 참여했으며, 새 버전이 정식 출시된 것을 보게 되어 매우 기쁩니다.

이제 원격탐사나 지리정보과학(GIS), 위성 영상 분석을 처음 접하는 중국어권 학생과 연구자들도 훨씬 편리하게 전 세계 위성 데이터를 탐색할 수 있게 되었습니다.

## Copernicus Browser란?

**Copernicus Browser**는 유럽연합(EU)의 지구 관측 프로그램인 **Copernicus(코페르니쿠스)**에서 제공하는 공식 온라인 위성 데이터 뷰어([browser.dataspace.copernicus.eu](https://browser.dataspace.copernicus.eu/))입니다.

방대한 원본 원격탐사 데이터를 직접 다운로드하고 전처리할 필요 없이, 웹 브라우저만으로 전 세계 위성 영상을 바로 조회하고 탐색할 수 있습니다.

## 주요 기능

Copernicus Browser는 하나의 인터랙티브 공간에서 다양한 지구 관측 아카이브를 제공합니다.

- **전 세계 위성 영상 탐색**: 지구의 어느 지역이든 확대·이동하며 지형과 지표면 변화를 직관적으로 확인할 수 있습니다.
- **다중 위성 데이터 지원**: **Sentinel-1**(SAR), **Sentinel-2**(다분광 광학), **Sentinel-3**, **Sentinel-5P**, **Sentinel-6**을 비롯해 Copernicus 기여 미션(광학·SAR·DEM), Copernicus 토지 모니터링 서비스(CLMS), Sentinel-1 / Sentinel-2 글로벌 모자이크를 한곳에서 제공합니다.
- **시간 및 운량별 필터링**: 날짜와 기간, 운량 기준을 설정해 동일 지역의 시기별 변화를 손쉽게 비교할 수 있습니다.
- **다양한 밴드 조합 및 시각화**: 트루 컬러, 폴스 컬러, 식생 지수 및 사용자 지정 렌더링 방식으로 지표의 물리적 특성을 다각도로 살펴볼 수 있습니다.
- **과거 관측 영상 및 타일 다운로드**: 후속 GIS 분석이나 머신러닝 연구에 활용할 수 있도록 Sentinel 과거 영상과 타일 데이터를 간편하게 내려받을 수 있습니다.

## 전체 중국어 현지화 작업

원격탐사 도구에는 `L1C` / `L2A` 처리 단계, 밴드 조합, 운량 필터, 데이터셋 메뉴 등 전문 용어가 많습니다. 이번 업데이트에서 저는 탐색 탭, 검색 및 날짜 필터, 데이터셋 목록, 시각화 패널, 초기 안내 화면 전반에 걸친 간체 중국어 번역을 완료했습니다.

![Copernicus Browser 언어 선택 메뉴에 추가된 간체 중국어 항목](/assets/blogs/copernicus-browser-zh/language-selector.png)

이제 화면 왼쪽 상단의 언어 메뉴에서 **简体中文**(`ZH`)을 선택하면 즉시 중국어 인터페이스로 전환할 수 있습니다.

## 직접 사용해 보기

1. 브라우저에서 [Copernicus Browser](https://browser.dataspace.copernicus.eu/)에 접속합니다.
2. 왼쪽 상단의 언어 전환 버튼을 눌러 **简体中文**(`ZH`)을 선택합니다.
3. 지도를 확대하거나 관심 지역을 검색한 뒤 **Sentinel-2 L2A** 등의 데이터셋과 날짜를 골라 다양한 시각화를 살펴보세요.

원격탐사, 위성 영상, 지구 관측에 관심이 있다면 꼭 한 번 사용해 보시기 바랍니다!
