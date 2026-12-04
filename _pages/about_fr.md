---
layout: home
title: Accueil
permalink: /fr/
# English version: _pages/about.md. Keep both pages in step when editing.
lang: fr
alt_lang: en
alt_permalink: /

role: Data Scientist chez Quadratic Finance · Docteur en mathématiques appliquées
location: Région parisienne, France
photo: bio-photo-hmaissoro-round.jpg
cv_pdf: cv/CV_Hassan_Maissoro.pdf
news_limit: 3

picture_text: >-
  Beaucoup de données se présentent sous forme de courbes plutôt que de simples nombres. Ici, chaque courbe
  est une journée simulée de production d'électricité solaire, et les jours successifs sont liés entre eux :
  on parle de série temporelle fonctionnelle. Les courbes sont régulières le matin et le soir, mais
  irrégulières vers midi, quand le passage des nuages fait varier brusquement la production. En pratique, on
  n'observe chaque courbe qu'à travers quelques mesures bruitées. Mes travaux estiment cette irrégularité
  locale directement à partir des données, et l'utilisent pour choisir le niveau de lissage en chaque point.
  On obtient ainsi des estimations plus précises de la moyenne et de la covariance, et de meilleures
  prévisions de la courbe du lendemain.

interests:
  - name: Analyse de données fonctionnelles
    text: Estimation non paramétrique pour des courbes et des trajectoires.
  - name: Séries temporelles et prévision
    text: Données fonctionnelles dépendantes, prévision adaptative.
  - name: Apprentissage statistique
    text: Régularisation, sélection de modèles, inférence en grande dimension.
  - name: Quantification de l'incertitude
    text: Intervalles de prédiction et contrôle du risque en machine learning.
  - name: Applications
    text: Prévision de la consommation et de la production d'énergie, finance, données de capteurs, santé et sport.
  - name: Logiciels statistiques
    text: Implémentations efficaces et testées en R et en Python.

thesis: >-
  Ma thèse, encadrée par <a href="https://ensai.fr/equipe/valentin-patilea/">Valentin Patilea</a> et
  <a href="https://ensai.fr/equipe/myriam-vimond/">Myriam Vimond</a> au <a href="https://crest.science/">CREST</a>,
  a développé <strong>des méthodes adaptatives d'estimation et de prévision pour les séries temporelles fonctionnelles
  faiblement dépendantes</strong> à trajectoires irrégulières.

software:
  - name: adaptiveFTS
    text: Estimation et prévision adaptatives pour les séries temporelles fonctionnelles. Une nouvelle version arrive bientôt.
    url: https://github.com/hmaissoro/adaptiveFTS
  - name: MAPIE
    badge: contributeur
    text: Bibliothèque compatible avec scikit-learn pour les intervalles de prédiction, la quantification de l'incertitude et le contrôle du risque.
    url: https://github.com/scikit-learn-contrib/MAPIE
---

Je suis data scientist chez Quadratic Finance. Je suis titulaire d'un doctorat en mathématiques appliquées et d'un diplôme d'ingénieur en Data Science & Génie Statistique, tous deux obtenus au [CREST–ENSAI](https://ensai.fr/recherche/themes-de-recherche/). Ma thèse a développé des outils mathématiques pour apprendre à partir de courbes observées au cours du temps, à la croisée de la statistique non paramétrique, de l'analyse de données fonctionnelles et des séries temporelles, avec des applications à l'énergie dans le cadre d'une convention CIFRE avec [DataStorm](https://www.datastorm.fr/la-these-dhassan-maissoro-sur-les-donnees-fonctionnelles/).

Auparavant, chez Capgemini Invent Lab, j'ai contribué à [MAPIE](https://github.com/scikit-learn-contrib/MAPIE), une bibliothèque compatible avec scikit-learn pour les intervalles de prédiction, la quantification de l'incertitude et le contrôle du risque.
