# S77 transfer: primitive covering at a fixed clearance and arbitrarily deep optimum

Source [mac-mini S77, HYP-3792](https://github.com/eliottcassidy2000/math/commit/233aacb6bbacb8330c31fb15e946526bc17368db). The marked skip-and-patch arithmetic is correct locally; the random shallow-witness census does not imply isolation over all heights. We give an infinite primitive covering counterfamily to that extrapolation, with exact denominator, atom multiplicity, and normalized top mass.

## 1. Scope of the original band forcing

Put \(D=n^2-n+1\), \(t_*=n/D\), \(h=n/D\). For integer \(k\) the residue of \(k(n-1)\) is \(-k\bmod D\). Its circular distance is \(\|k\|_D\), not k at every height. Thus safety at this marked time is equivalent to \(k\bmod D\in[n,D-n]\). The smallest positive safe multiple of n−1 is indeed \(n(n-1)=D-1\); infinitely many larger multiples are safe. The progression of core residues is contained in the safe band rather than covering every site.

In the speed window [1,D−1], a local maximum at this specific time and height must contain speeds 1 and D−1: n is invertible modulo D, so the only speeds attaining the two signed boundary residues ±n are those two. At height h<1/2 there is no tent cusp, so an actual local maximum needs both signs of the slope among active speeds. This proves a conditional marked rigidity, not a global assertion that any near-extremal board must enter that time or denominator.

## 2. General marked phase replication theorem

For a finite positive integer speed set \(S\) with gcd one let its maximum clearance be \(H\in(0,1/2)\); its finite maxima are reduced fractions \(a_j/q_j\). The rationality and finiteness follow from the piecewise-affine chart in [S76](https://github.com/eliottcassidy2000/each-problem/commit/3b65b04cc1b9a8e3aa1f6d4acd543742a4331941). Choose a positive integer \(w\) divisible by every \(q_j\). For any prime \(P\nmid w\) put
\[
 S_P=PS\cup\{w\},\qquad b_P=P-2\lceil PH\rceil+1.
\]
If \(b_P>0\) (true for all sufficiently large P), then
* \(S_P\) is primitive and has one more speed than S;
* \(M(S_P)=H\) exactly;
* each old atom \(a_j/q_j\) has exactly \(b_P\) surviving inverse images, all of reduced denominator \(Pq_j\).

Proof: the scaled core at t has value \(F_S(Pt)\), hence caps the full chart at H. The lifts of one old atom are \(t_k=(a_j+q_j k)/(Pq_j)\), \(0\le k<P\). As \(k\) varies, \(wt_k=(w/q_j)(a_j+q_j k)/P\) runs through every residue mod P, since \(P\nmid w\). Exactly the residues \(\lceil PH\rceil\) through \(P-\lceil PH\rceil\) survive. The all-zero residue is excluded since H>0; it is precisely the lift whose numerator is divisible by P. Every numerator is coprime to \(q_j\), so the surviving denominators are exactly \(Pq_j\). The gcd of the new speeds is \(\gcd(P,w)=1\); w is not a multiple of P, proving distinctness.

In particular the minimum denominator among maximizing times grows exactly by P, not just the number of phases. And if the old two inward slopes are \(a,b\), every surviving lift has inward slopes \(Pa,Pb\): the new speed is strictly above H there, since the denominator of H divides w (it divides an old q_j) and P is coprime to w. Therefore the top mass coefficient of the new chart is exactly \(b_P/P\) times the old coefficient. At each finite P the positive near-top window follows S76. The phase measure renormalized by the top deficit (not by total mass) replaces every old mass by b_P equally weighted copies of weight 1/P of the original mass; if instead normalized to probability these copies have weight 1/b_P of the old probability mass.

## 3. A primitive covering family at near-founder height

Let \(d\ge3\), take \(S=\{1,\ldots,d-1\}\), and \(w=d(d+1)\). The AP reaches H=1/d precisely at units \(a/d\): the d points \(0,t,\ldots,(d-1)t\) have pairwise circular separation at least H, so H≤1/d; equality forces all d gaps equal and t a generator of the d-gon. Conversely every unit gives that clearance.

Thus for every prime \(P\nmid d(d+1)\) with \(b_P>0\), the d-speed set
\[
 \{P,2P,\ldots,(d-1)P,\ d(d+1)\}
\]
has a multiple of **every q=2,...,d+1** (including d and d+1 supplied by the final speed). It is primitive, has M=1/d, exactly \(\varphi(d)b_P\) maximizing phases, and all maximizing phases have denominator Pd. This is the covering convention for \(d+1\) runners. Its top weight is \(b_P/P\) times the AP weight from S76.

At d=13 it is a primitive covering 13-speed family with exact maximum 1/13, only \(1/2379\) above \(14/183\). For \(P=17,19,23\), the minimum maximizing denominators are 221,247,299 and the counts are 168,192,240. Denominators are unbounded while clearance stays fixed. These are not beaters of 14/183 or counterexamples to LRC. They contradict only a blanket extrapolation of the shallow/bulk census or the assertion that deep witnesses can arise only from the one original skip-and-patch center. The near-extremal depth obstruction persists even after gcd normalization and even with all divisor obligations through d+1.

Exact named check, 20,334 old-atom lifts:
~~~python
from math import gcd
from fractions import Fraction as F
checks=0
for d in range(3,15):
    w=d*(d+1)
    for P in [3,5,7,11,17,19,23,31,37,41,43,47,53]:
        b=P-2*((P+d-1)//d)+1
        if gcd(P,w)!=1 or b<=0: continue
        speeds=[P*j for j in range(1,d)]+[w]
        assert len(set(speeds))==d
        assert all(any(v%q==0 for v in speeds) for q in range(2,d+2))
        atoms=[]
        for a in range(1,d):
            if gcd(a,d)!=1: continue
            for k in range(P):
                t=F(a+d*k,d*P); z=(w*t)%1
                checks+=1
                if min(z,1-z)>=F(1,d): atoms.append(t)
        assert len(atoms)==b*sum(gcd(a,d)==1 for a in range(1,d))
        assert all(t.denominator==P*d for t in atoms)
assert checks==20334
~~~

## 4. Connections

The archived [primitive saturated floor correction](https://github.com/eliottcassidy2000/math/commit/48a7fc0e5a5bad49684f3ca456c5e2c74faedce8) already notices the finite board \(2\{1,\ldots,12\}\cup\{13\}\); that is the same idea with a particular small scaling factor (2 supplies the 14 obligation). Our patch supplies both missing obligations, preserving primitivity and forcing all maximizing denominators to grow with arbitrary large prime scales. The [odd-denominator Pythagorean midpoint depth](https://github.com/eliottcassidy2000/math/commit/fbf82fbc68d7d3b61107be6f001430ed11be1190) distinguishes valuation depth and the midpoint parity register; here an extra speed explicitly removes the unique low-denominator lift. The [trapped-cut dilation escape](https://github.com/eliottcassidy2000/math/commit/101931f12bfff4c773bc2f8c924eb6e896e3547f) is complementary: an exclusion of particular tight families need not imply a global deep-modulus rule. This new family is a stress test for any proposed finite denominator cap that aims to prove a uniform lower bound only using optimal times. It does not rule out a finite low-denominator bank for a strictly smaller clearance, or a relation-lattice case split.
