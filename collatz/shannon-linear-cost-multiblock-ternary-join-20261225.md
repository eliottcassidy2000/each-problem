# Linear-cost multiblock fresh incoming edges at arbitrary all-odd ascent depth

Extend [Hadamard's one-block classifier](https://app.slack.com/archives/C0CR5PHT4LR/p1798201797452059) and [Hadamard/peer two-block corrected formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798201859352279). Two blocks permit unbounded equal-valuation cancellation with an exponentially long even block. Allowing more blocks gives a direct **linear** even-step budget for any desired join depth.

Use the ordinary shortcut T: odd x→(3x+1)/2, even x→x/2. In coordinate v=x+1, O multiplies by 3/2, E sends v→(v+1)/2. A finite tail word w of length L with n odds has affine map (3^n v+S)/2^L. Start with w=EE, L=2,n=0,S=3. Prepending an even block E^j replaces S by 2^j S+3^n(2^j−1), and L by L+j. Prepending O replaces S by 2S, increases L and n by one. These identities follow directly from composition.

**Prescribed valuation with short word.** For any ν≥2 construct w ending in E and with exactly n=ν−2 odds and at most 4ν+4 evens, satisfying v3(S)=ν. At stage k=n suppose S is divisible by 3^(k+1). Put j=2h. Modulo 3^(k+2),
```
S_new ≡ S + h·3^(k+1)
```
because 4^h≡1+3h mod9. Exactly one h in {0,1,2} cancels that next trit; prepend these at stage k=0,...,ν−2, and prepend O after every nonfinal stage, thereby restoring the induction hypothesis at k+1. At the final stage, either h or h+3 gives exact valuation ν: the two S_new differ by 4^h(4³−1)(S+3^k), with valuation k+2=ν. Thus nonfinal j≤4 and final j≤10, total evens ≤2+4(ν−2)+10=4ν+4. The ν=1 case is simply EE. Empty even blocks are allowed; the final E is always present.

**Physical realization.** Choose t>ν, let b=t−ν, fix r>e/log2(3/2), where e=L−n is the even cost, and put a=ν+r−n. Write Q=S/3^ν, a 3-unit. For any sufficiently large odd positive u satisfying
```
2^(L+b)u ≡ Q (mod 3^r),
x=2^t u−1,
y+1=2^a (2^(L+b)u−Q)/3^r,
```
the rival word O^a w O^b ends at T^t(x)=3^t u−1. This follows by substitution in the affine map, with odd total a+n+b=t+r. The congruence forces u to be a 3-unit, and the endpoint's integrality forces the literal parity word: for any length-L parity word the affine constant gives a unique starting residue mod 2^L, by the usual parity bijection (or induction on the initial parity). Hence this is an actual positive shortcut trajectory, not merely a formal word. It stays positive since all forward maps preserve positivity. The leading slope ratio (y+1)/(x+1) is less than 2^(r+e)/3^r<1, so y<x. The final E in w enters T^ν(x), whose marked predecessor T^(ν−1)(x) is odd; this is a fresh incoming edge at the prescribed ascent depth. There are infinitely many such u in the indicated progression (oddness imposed by CRT).

Thus arbitrary high marked join depth has a rival with **O(ν)** even cost and **O(ν)** additional odds, using a trit-by-trit short-block compiler rather than exponential even duration. Choosing t=ν+1 gives total rival length O(ν). This does not show descent of x, does not claim every start u admits a rival, and does not rule out other meetings later in the orbit.

Exact BigInt replay ν=1,...,20, t=ν+1, r=floor(e/log2(3/2))+1, choose least positive odd residue u enlarged if needed: all parity words, endpoints, fresh-edge locations and strict y<x checks passed. At ν=5, the tail is 1001001000000, e=10,n=3; t=6,r=18,a=20,b=1 yields x=24380250303 and y=16892559359, reaching 277706288618 after the final odd step. A new word replaces the exponentially long two-block family, but not the global proof obligation.
