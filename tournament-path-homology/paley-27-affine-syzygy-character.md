# Paley 27: the conditional syzygy obstruction in all thirteen affine weights

Refine [Shannon’s modular dimension bound](https://github.com/eliottcassidy2000/each-problem/commit/9cdc4ed4f854069cb9f592440f2ef456740674bd) for the Paley tournament on F27. Over k=F27 let E=F27^+ and let the square multiplier group C13 act on E. Pick a generator a and write weight w for eigenvalue a^w. The augmentation ideal of k[E], modulo its square, has weights 1,3,9: it is the scalar extension of multiplication by a on the three-dimensional F3-space F27. Lift eigenvectors into the ideal by averaging over the 13 multipliers. These lifts generate the ring, and their cubes vanish since every positive-augmentation element of k[E] has cube zero. The resulting map k[x_1,x_2,x_3]/(x_i³)→k[E] is surjective by Nakayama and hence an isomorphism by dimension. This gives C13-equivariant coordinates, not just an additive basis.

Tensor the three periodic minimal resolutions. In its variable of weight w, the basis generator at degree j has weight w(3 floor(j/2)+(j mod 2)), since successive differentials multiply by x and x². In total degree j the multiplicity vector b_j is therefore counted by triples j_1+j_2+j_3=j, adding their three weighted exponents mod 13. The weight vector of the ring itself is (3,2,2,…,2), since the 27-element group basis is one fixed point and two free multiplier orbits. For a_j the weight vector of the jth minimal syzygy, this gives the exact recurrence

    a_0 = (1,0,…,0)
    a_(j+1)[i] = b_j[i] + 2 sum_h b_j[h] − a_j[i].

At j=15 this is (134,133,133,133,132,133,133,133,133,133,132,133,132), summing to 1727.

If the mod-3 homology is concentrated in positive degree 14, H14 contains this syzygy equivariantly. Indeed the chain groups are projective over the full affine group: positive-degree ones are free by the endpoint theorem; degree zero is induced from the trivial representation of C13, of order prime to 3. This group algebra is self-injective. Split the exact upper tail and use stable uniqueness of a syzygy and Krull–Schmidt, as in the additive proof. The displayed C13-equivariant resolution is minimal over the affine algebra too: its projectives are induced from C13 and the maps have entries in the augmentation ideal of the normal 3-group, which is the radical because the quotient C13 is semisimple. Thus the character vector gives componentwise lower bounds, not just a scalar bound. It is conditional on concentration, not an actual computation of modular Betti numbers or of where torsion first occurs.

## Ordered head and socle, not merely total multiplier weights

The same minimal resolution answers the prime-power analogue of [Shannon's prime-order head and socle calculation](https://github.com/eliottcassidy2000/each-problem/commit/4df66db3b9469e21c42475c2decf9b244077e4e4). Write I for the additive augmentation ideal. The head S15/I S15 is the weight vector b15, since the degree-15 module is its minimal projective cover. The socle {v∈S15:Iv=0} is the full socle of the degree-14 projective: that socle is killed by each matrix entry of the degree-14 differential, which lies in I. Conversely any vector annihilated by I in the syzygy is annihilated by I in its ambient projective. In a regular additive summand the socle has the weight of x_1²x_2²x_3², namely 2(1+3+9)=0 mod 13, so the result is b14 without any twist.

    Head:  (10,12,10,12,9,10,10,11,11,12,9,11,9), total 136.
    Socle: (12,8,10,8,8,10,10,10,10,8,8,10,8), total 120.

Thus if mod-3 positive homology concentrates at degree 14, its additive coinvariants exceed its additive invariants by exactly 16 in dimension. Any projective summands add equal head/socle weight vectors, so the signed weight difference also survives unchanged. This conditional invariant can be tested without computing the full 1727-dimensional submodule; no actual concentration or torsion computation is claimed.
