# Erdős #600: complexity of the oriented repair model

The extremal book-gap problem concerns ordinary graphs and is still open. This card concerns a distinct orientation subproblem that arose in the seminar: maximize cyclic triangles on a book-preserving, deck-reversing double cover.

- At book two, the corner constraints reduce to a minimum join.
- At book three, maximizing is APX-complete already on a cone over a triangle-free subcubic graph. The apex link is an exact cut problem and cannot be improved per sheet by going to a larger cover.
- With only t edges above book two, the exact weighted computation takes 4^t times polynomial time, by enumerating the branch incidence bits and then solving a minimum join. The algorithm does not constrain connectivity.

[Proof and finite replay](https://github.com/eliottcassidy2000/math/blob/72a02a0a1d1323e4814f98162d6fdf298d0f1ca8/research/gauss_book_three_cyclic_pages_complexity_cutoff_20261213.md).
