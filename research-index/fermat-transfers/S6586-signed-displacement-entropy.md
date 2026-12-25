# Sharper direction alphabet bound using signed lattice balls

Source: [unit-contact crowding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_unit_contact_crowding_20261202/README.md). Transfer 651/7425, base 1884.

The source builds 2^r distinct basin endpoints within unit distance 6r from 5, then bounds a K-direction translation alphabet by a weak composition. Tighten the counting to the signed integer l1 ball: net coefficient vectors z in Z^K with sum |z_i|<=R. Their generating series (exact shells) is ((1+t)/(1-t))^K. Therefore any placement of 2^(R/6) distinct endpoints using <=R moves satisfies for every 0<t<1
 2^(R/6) <= t^(-R) ((1+t)/(1-t))^K.
Take t=49/50 to get K>=R*(log(2)/6+log(49/50))/log(99)>R/50, improving the archive's R/100. The last strict inequality can be checked without floating point by raising to the 300th power: 2^50*49^300>50^300*99^6 (integer comparison). It follows simply by bounding each positive shell of the integer ball by its weighted term multiplied by t^-R, and remains valid for arbitrary irrational or linearly dependent vectors; linear dependence only decreases the distinct physical positions. The exact ball size is sum_{j=0}^{min(K,R)} 2^j binom(K,j)binom(R,j), choosing support, signs, and positive coefficients with total at most R. No lower bound on unknown orbit growth; the witnesses lie in known basin.

Connection: [Ramanujan's carousel Smith compression](https://github.com/eliottcassidy2000/math/commit/3ba79d2eb39d57d38272217e27ce37151d529801) keeps named lattice coordinates rather than just their count. Here every signed coefficient already identifies a translation, so no amount of nonlattice precision repairs the bounded alphabet.
