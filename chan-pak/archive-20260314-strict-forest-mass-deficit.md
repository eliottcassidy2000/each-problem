# Strict deficit of the guessed all-order Fourier mass

Source: [S110h](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5); exact forest mass in the adjacent S110f transfer.

At level 2k, with f=n−2k≥1, the normalized squared energy is [z^k]((1+z)/(1−z))^f divided by (n)_(2k). The old numerator 2f^k is a strict upper bound at every k≥3 and f≥2, with equality precisely on k≤2 or f=1 (for positive k).

Direct injection: a term of the true numerator is a choice of r labels from [f], r positive lengths summing to k, and one independent bit per label. Fix a canonical injection from the 2^(r−1) patterns of the last r−1 bits into the r! orders of the chosen labels; r!≥2^(r−1). Record the first bit as the sign of the whole word. In the chosen order, write each label in one contiguous run of its marked length (use the lengths attached to labels, not to their order). This embeds the true numerator into two signed copies of [f]^k. If k≥3 and f≥2 the word aba^(k−2) for a≠b cannot occur. For k≤2 or f=1 the injection is onto by the r≤2 case, where the orders fill all bit patterns and no word has a split label.

At n=8, k=3, the normalized energy is 12/20160=1/1680, not 16/20160=1/1260. The missing words are exactly the kind of repeated-but-disconnected mark that the forest component count must not treat as a fresh free interleaving.
