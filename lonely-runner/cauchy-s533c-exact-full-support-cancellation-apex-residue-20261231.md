# S533c: exact full-support cancellation with resonances present

[Source S533c](https://github.com/eliottcassidy2000/math/commit/e6f24757cd18f1040ca4fec861c9ae83816d721a) corrects its earlier all-order support claim but still makes a false equivalence between existence of full-support resonance and nonzero signed debt. The distinction matters even at n=6, with the original five distinct positive speeds.

## Exact resonance existence versus value
For threshold 1/n put q=n/gcd(n,2). For nonzero Fourier coefficients the allowed m have q not dividing m (not necessarily units when q is composite). For primitive speeds v_i, choose one nonzero residue r_i mod q for each. It lifts to a resonant integer vector if and only if sum v_i r_i=0 mod q: solve sum v_i z_i= -sum v_i r_i/q by Bezout, and use m_i=r_i+qz_i. None can be zero. This proves the support criterion, but the signed centered correlation can vanish despite such terms. In the q=3 case exactly one nonmultiple of 3 excludes all full-support resonances; the other cases need not yield nonzero debt.

## Exact apex-residue law, all thresholds
Write f_n(t)=n*1_{||t||>=1/n}-(n-2), with values 2 and -(n-2). Endpoints have no effect on integration. This is n times the centered safe indicator, and has zero integral. For a fixed bank v of k speeds, let L=lcm(v), D=nL, and F(t)=prod_i f_n(v_i t). F is piecewise constant on each cell [(j-1)/D,j/D]. Let H(u)=integral_0^u f_n(t)dt, extended periodically; H(0)=H(1)=0. For every positive integer x,

x * integral_0^1 F(t) f_n(xt) dt
 = sum_{j=1}^D F_j [H(xj/D)-H(x(j-1)/D)].

The entire right side depends only on x mod D, exactly, not asymptotically. This supplies a finite residue register for the actual signed correlation, not merely a nonzero Fourier support. In particular multiples of D cause exact full-support cancellation without any assumption on the resonances. Further, x and D-x have opposite normalized correlations since f_n is even and H odd. The period D/2 is thus always a zero residue when D is even.

This proof is independent of numerical Fourier truncation and gives a finite exact evaluation for every x, including x much larger than D.

## Sharp explicit example for the archived n=6 claim
Normalize instead g=f_6/2, equal to +1 on the safe region and -2 elsewhere. The source's centered indicator is g/3. Take base (1,2,3,5), L=30, D=180. Exact evaluation gives zero apex residues mod 180:
0, 10, 45, 90, 135, 170.
Thus every positive x in these six classes, with x distinct from 1,2,3,5, gives five distinct primitive speeds with zero full-support debt. There are at least three speeds prime to 3, so full-support resonances certainly exist. The smallest such x is 10; for (1,2,3,5,10) an explicit resonance with every coefficient nonzero mod 3 is (1,1,1,-1,-1) adjusted using Bezout: its dot product is -9, add 9 to the first coefficient to obtain (10,1,1,-1,-1), with dot product zero. This directly disproves the numerical converse.

Replay (integer pseudocode; Hnum(z)=D H(z/D) for g):
```
Hnum(z):
    s = z % 180
    return -2*min(s,30) + max(0,min(s,150)-30) - 2*max(0,s-150)
for r in range(180):
    E = sorted({0,180} union {(6*j+1)*30/v,(6*j+5)*30/v for v in [1,2,3,5] for j in range(v)})
    z=0
    for a,b in consecutive_pairs(E):
        p=product(1 if 60<=((a+b)*v)%360<=300 else -2 for v in [1,2,3,5])
        z += p*(Hnum(r*b)-Hnum(r*a))
    if z==0: emit(r)
```
The output is the six residues above. Actual centered correlation is z/(180*x*3^5). As separate exploratory check, exact event-cell integration on 40,544 primitive five-sets of speeds <=24 with >=2 active mod-3 speeds finds numerous exact zero examples, including (1,2,3,6,18), (1,2,4,6,16), (1,2,4,6,18), (1,2,4,8,24). No positivity or unrestricted Lonely Runner conclusion follows.

Related archive lenses: [physical window localization](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [signed 23/89 clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). Erdős's arbitrary-period commensuration bound on a comb against a periodic set concerns the related unsigned read; this formula keeps the exact signed endpoint current.
