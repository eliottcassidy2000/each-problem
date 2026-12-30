# Inert-prime residue image for cyclic quintic difference ratios: exact small-prime sieve

Input [the non-split unit law and residue image](https://github.com/eliottcassidy2000/each-problem/commit/e88be1a7f082b4e421b14b980d030b248c86f292). For nonopposite shifts a,b, up to inversion and replacing sigma by another generator one may take a=1,b=2; changing orientation of one shift negates the norm ratio (odd degree). At an inert prime p, with tau a generator of the order-five residue Frobenius, the first-residue image is

    { N(z/(z+tau z)): z!=0, Tr(z)=0 } ⊂ F_p^*.

Since trace-zero has dimension four, the computation can reduce to its projective points (p³+p²+p+1 representatives). A straightforward integer finite-field multiplication implementation enumerates all such points. The resulting necessary first-residue sieve depends only on p and which Frobenius generator sigma induces, not on the global quintic coefficients. Changing tau through its nontrivial powers may swap the two pentagons or reverse orientation, so the images are unchanged up to inversion and negation. No assertion of higher-precision lifting or sufficiency follows.

A sharper symbolic special case occurs at p=2: the multiplicative residue group has only one element, hence the unit law is the whole first-residue condition. At p=3, the first-residue computation is small enough to enumerate from the quartic projective register exactly. This is a bounded local rejection test, not a proof of global generator existence.
