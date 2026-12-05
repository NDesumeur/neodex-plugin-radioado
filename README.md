# Radio Ado

Une vraie radio qui ne passe que des chansons d'**Ado**, prises sur sa chaîne YouTube officielle : ses titres, ses reprises (歌ってみた) et les nouveautés dès leur sortie.

*English version: [README.en.md](README.en.md)*

## Comme une vraie radio

- On ne choisit pas la chanson : **tout le monde entend la même chanson au même moment**. La grille est calculée à partir de l'heure, sans rien demander à un serveur.
- **Allumer** prend la chanson en cours là où elle en est. **Éteindre** coupe le son. En rallumant, on retombe sur ce qui passe à ce moment-là.
- Radio éteinte, l'écran montre quand même la chanson qui passe en ce moment.
- **À suivre** : les quatre chansons suivantes, avec leur heure de passage.
- **☆** met la chanson en cours dans tes favoris. **Mes favoris** montre l'heure de leur prochain passage.
- Le son continue si tu changes d'onglet.

## Commandes

| Touche | Action |
|--------|--------|
| Espace | allumer ou éteindre |
| F | favori |
| + et − | volume |

## Le widget

Sur l'accueil de NeoDex, le widget montre la chanson qui passe et sa barre. Son bouton allume ou éteint la radio sans ouvrir son onglet. Un clic ailleurs ouvre Radio Ado.

## Dans l'appli Radio

Quand Radio Ado est installée, elle devient une **station de l'appli Radio** : le poste prend un habillage bleu avec une fleur, et Radio Ado joue directement dans le poste.

## D'où vient la musique

- La **liste des chansons** vient du serveur de NeoDex. Il garde une liste triée à la main (sans teasers, instrumentales, lives ni interviews), avec la durée de chaque chanson, et y ajoute les nouvelles vidéos de la chaîne officielle d'Ado. Radio Ado ne la redemande qu'une fois par semaine. Sans réseau, elle se sert de la liste livrée avec le plugin.
- Le **son** est lu chez YouTube par **NeoMusic**, installé avec Radio Ado (il faut NeoDex 3.5.0 ou plus, qui charge une chanson en quelques secondes). Il ne passe jamais par le serveur de NeoDex et n'est pas gardé sur le disque.

## Ce qui est gardé

Tes favoris, le volume et le nombre de chansons écoutées, synchronisés entre tes appareils. La chanson en cours n'est pas enregistrée : elle se recalcule avec l'heure.

## Succès

7 succès : première écoute, 10 et 100 chansons, 20 reprises, 10 favoris, une chanson entre minuit et 4 h, 100 chansons différentes. Une chanson compte quand on en a entendu au moins une minute.
