# S6106 — Complete integral multiplicative ratio classification for an apex flip

Source: [planar prime ports and dyadic inverse charts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_planar_prime_ports_20261123/DYADIC-PORTS.md). PROVED, for apex edits in one-apex tournaments, not arbitrary tournament edits.

Let H(w) be Hamilton path count for an apex on an ordered transitive chain, with O/I recording outgoing/incoming contacts. The source formula is
H(w)=1+A(w)+Σ_{i<j, O_i,I_j} 2^(j-i-1),
where A counts adjacent OI. The strong interval begins at the first O and ends at the last I; outside it are ordinal singleton pads that leave H unchanged. A transitive word has H=1.

**Theorem.** If a single apex contact reversal increases H from h to an integer multiple kh, k>1, then k=1+2^t for an integer t≥1. If h>1, necessarily h=2^r+1 (r≥1). Conversely every pair (h,k)=(2^r+1,1+2^t) occurs, as does (1,1+2^t). In particular there is no apex flip p→7p, even without primality; if the lower height is prime it is a Fermat prime (except the transitive case h=1, which is not prime).

Proof. For a fixed nontrivial strong interval of length L, H≥2^(L-2)+2 by the extreme OI pair and at least one adjacent OI. In an interior edit at index i (zero-based), a positive O←I change adds at most 2^(L-i-1) (geometric series plus a possible adjacent bonus); an O→I change adds at most 2^i. Both bounds are at most 2^(L-2)<H. Removing a boundary contact only decreases H since no opposite oriented pair can be created beyond the strong interval, possibly after deleting singleton pads. Thus an increasing nontrivial integral ratio must extend the interval. By reversal+converse it suffices to put a new O before its first O, with t intervening I's.

For the old core w, let B=Σ_{j:I_j}2^j and W=1+B. Since w starts O, W is odd. If t=0, the gain is B; if t≥1 it is 2^t W, including the contribution 2^t of the intervening I's. The first O alone contributes B/2 and at least one bonus, so B<2H and W<2H. In t=0, a positive integral ratio would make B an even positive multiple of the odd H, impossible. In t≥1, coprimality forces H|W, hence W=H. Expand the missing geometric weights:
W-H=#I-A(w)+Σ_{i<j, I_i,I_j}2^(j-i-1).
This nonnegative defect vanishes exactly when there is one I. Thus w=O^r I and H=2^r+1. Conversely insert O at distance t+1 before its first O, with t I's between, by changing one external I to O; gain 2^t H. The converse-reflected construction works at the other end. For a transitive word I^a O^b, every increasing apex flip creates O I^t or O^t I as its strong interval, hence H=2^t+1. This exhausts the cases. If 2^r+1 is prime, r must be a power of two by factoring for odd divisors of r.

## Literal checks
Enumerated all binary contact words of lengths 1 through 13, and all strictly increasing single contact edits (97,188 edges). Every integral increasing ratio lies in {3,5,9,17,33,65,129,257,513,1025,2049,4097}; every nontrivial lower height in those edges is 2^r+1. Replay (JS):
```js
function H(w){let h=1;for(let j=0;j<w.length;j++)if(w[j]==="I")for(let i=0;i<j;i++)if(w[i]==="O")h+=2**(j-i-1)+(j===i+1?1:0);return h}
let checked=0;
for(let n=1;n<=13;n++)for(let z=0;z<2**n;z++){
 let w=Array.from({length:n},(_,i)=>z>>i&1?"O":"I").join(""),h=H(w);
 for(let i=0;i<n;i++){let v=w.slice(0,i)+(w[i]==="O"?"I":"O")+w.slice(i+1),g=H(v);
 if(g<=h)continue;checked++;if(g%h)continue;let r=g/h;
 if(r<3||((r-1)&(r-2))||(h>1&&((h-1)&(h-2))))throw Error([w,v,h,g]);}
}
console.log(checked);
```
## Cross-source dictionary
* Fermat rungs: prime lower height forces a Fermat number, not a classification of Fermat primes; the multiplicative spectrum here has a geometric cut.
* Binary Ferrers: the nonnegative defect W−H is a weighted I-pair staircase plus unpaired contacts. No cancellation can hide a second I.
* Dyadic integer inverse vs planar polynomial interpolation: the exact discrete divisibility test excludes factor seven even where a local Jacobian is invertible.
* Euclid S28/29's equal cost second crossing level ([S29](https://github.com/eliottcassidy2000/each-problem/commit/f13cc53df5d7a8f50725af32c43b531c64a3396c)): retaining actual ordered pair defects rather than a single aggregate scalar distinguishes the physical move. Here the defect is even stronger: all terms nonnegative and zero iff a single incoming contact. Not a transfer of general crossing-number results.

The restriction is crucial: the source's actual 163→1141 edge has a general eight-vertex strong core. This theorem cannot exclude it, and does not solve Chan–Pak.
