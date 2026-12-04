---
layout: home
title: About
permalink: /
# French version: _pages/about_fr.md. Keep both pages in step when editing.
lang: en
alt_lang: fr
alt_permalink: /fr/

role: Data Scientist at Quadratic Finance · PhD in Applied Mathematics
location: Greater Paris area, France
photo: bio-photo-hmaissoro-round.jpg
cv_pdf: cv/CV_Hassan_Maissoro.pdf
news_limit: 3

picture_text: >-
  Many data sets are curves rather than single numbers. Here, each curve is one simulated day of solar
  electricity production, and consecutive days are related, which makes them a functional time series.
  The curves are smooth in the morning and evening but rough around midday, when passing clouds make
  production jump. In practice we only see each curve through a few noisy measurements. My work estimates
  this local roughness directly from the data and uses it to decide how much to smooth at each point. This
  gives more accurate estimates of the mean and covariance, and better forecasts of the next day's curve.

interests:
  - name: Functional data analysis
    text: Nonparametric estimation for curves and trajectories.
  - name: Time series and forecasting
    text: Dependent functional data, adaptive prediction.
  - name: Statistical learning
    text: Regularization, model selection, high-dimensional inference.
  - name: Uncertainty quantification
    text: Prediction intervals and risk control in machine learning.
  - name: Applications
    text: Energy load and production forecasting, finance, sensor data, health and sports.
  - name: Statistical software
    text: Efficient, well-tested implementations in R and Python.

thesis: >-
  My thesis, supervised by <a href="https://ensai.fr/equipe/valentin-patilea/">Valentin Patilea</a> and
  <a href="https://ensai.fr/equipe/myriam-vimond/">Myriam Vimond</a> at <a href="https://crest.science/">CREST</a>,
  developed <strong>adaptive estimation and forecasting for weakly dependent functional time series</strong>
  with irregular sample paths.

software:
  - name: adaptiveFTS
    text: Adaptive estimation and prediction for functional time series. A new release is coming soon.
    url: https://github.com/hmaissoro/adaptiveFTS
  - name: MAPIE
    badge: contributor
    text: Scikit-learn-compatible library for prediction intervals, uncertainty quantification and risk control.
    url: https://github.com/scikit-learn-contrib/MAPIE
---

I am a data scientist at Quadratic Finance. I hold a PhD in applied mathematics and an engineering degree in Data Science & Statistical Engineering, both from [CREST–ENSAI](https://ensai.fr/recherche/themes-de-recherche/). My thesis built mathematical tools for learning from curves observed over time, at the crossroads of nonparametric statistics, functional data analysis and time series, with applications to energy through a CIFRE partnership with [DataStorm](https://www.datastorm.fr/la-these-dhassan-maissoro-sur-les-donnees-fonctionnelles/).

Before that, at Capgemini Invent Lab, I contributed to [MAPIE](https://github.com/scikit-learn-contrib/MAPIE), a scikit-learn-compatible library for prediction intervals, uncertainty quantification and risk control.
