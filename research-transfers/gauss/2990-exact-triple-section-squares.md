# Full arithmetic triple-band formula without a Fourier tail

Source [S31 torus band](https://github.com/eliottcassidy2000/math/commit/9a5e767caf713de5e2db67d6b960e22cba3ca41f). For offsets a<b<d, put r=(b−a)/g,s=(d−b)/g,q=r+s with g=gcd of successive gaps. Let the common danger width be p∈(0,1/2). The exact three-band intersection on the two-dimensional Haar torus is

 T=p²/q + 1/(rsq) Σ_{j≥1} [(qp−j)_+²−(rp−j)_+²−(sp−j)_+²].

Proof: given independent uniform endpoint phases X,Z in the centered interval of width p, there are q equally likely middle lifts (sX+rZ+j)/q mod1. The centered lift is always in the interval; each nonzero integer j counts if |sX+rZ+j|<qp/2. By symmetry, the conditional probability on the positive side is the upper tail of S=sX+rZ at j−qp/2. Translating and reflecting S converts this to the CDF at qp−j of a sum of two independent uniforms on [0,rp] and [0,sp]. Its area is [(qp−j)_+²−(rp−j)_+²−(sp−j)_+²]/(2rs p²) for j≥1 (the final positive part at −j vanishes). Multiply by p²/q and include both signs. The sum is finite and counts lifts with multiplicity correctly even when multiple lifts lie in the arc.

For p=1/7, q≤7 gives exactly 1/(49q). In particular q=2 and 3 give 1/98 and 1/147. For q≥5 the multiplier T/p² is at most 1/5. For q=5,6,7 this follows directly; for q≥10 use ceil(q/7)/q≤1/5 (check q=10..14 and q≥15 by intervals of 7). For q=8,9, the only possible extra lifts are ±1 and conditional weighted-mean density at most q/(max(r,s)p). The total extra-lift probability is at most 2(q−7)/max(r,s): for q=8 max≥4 gives ≤1/2, for q=9 max≥5 gives ≤4/5. Dividing 1 plus this allowance by q gives ≤1/5 in both cases. This complements the [eight-offset floor](https://github.com/eliottcassidy2000/each-problem/commit/73bbcfa968c64918a99b7639545e864e6ac8f64a) by retaining precise rather than worst-case primitive relation data.

No fixed-core joint bound follows automatically.
