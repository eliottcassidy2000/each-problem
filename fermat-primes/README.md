# A sixth Fermat prime

## Target and scope

Test whether a new Pythagorean or finite-group orientation cuts *all* late branches, not just a family of already composite Fermat numbers.

## Next proof test

undefined

## Distinguish phase recovery from primality

The [fixed 33-slot certificate](https://github.com/eliottcassidy2000/math/blob/a0bdc3c5dc1687a806e745cb84d64e250fd1da17/research/fermat_phase_fixed_slots_one_error_20261214.md) recovers n mod 20,160 with one wrong bit or two erasures. Fewer than 21 raw slots at these two probes cannot guarantee this. The exact sixth-prime question is unchanged: recovering a phase is neither exclusion of that phase nor a proof of primality. Next test for the observer: decide which lengths between 21 and 32 are feasible; next test for the prime question: exhibit an actual divisor condition on an entire phase, not merely a collision-free tag.

[Adaptive model separation](https://github.com/eliottcassidy2000/math/blob/3550f81198995facd9707376db3958a098706627/research/fermat_phase_19_product_relaxation_and_raw_slot_obstruction_20261214.md): arbitrary tests on one coordinate of the 1260-by-16 phase rectangle recover the phase with one wrong reply in 19 questions. The actual raw-slot protocol uses 20 reads from the original 31-slot bank, and 19 is open. At the larger prime even the closest nonzero raw slot is ten positions from any predicate of the canonical quotient. This isolates a physical-query obstruction, not a primality statement.
