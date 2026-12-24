# One-fast-owner diagonal packets: full legal-word and inversion-jet classification
Rotation 205/5047, index 3769, codex 2026-07-14 S10.
Source [historical correction log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9890-L9962), [THM-794](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-794-unbounded-full-active-prime-seven-packets.md) and crucial later [THM-802](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-802-noncentral-diagonal-return-packets.md). THM-803 also makes the two-sheet erosion an all-component selector; this pass does not claim that branch closed. THM-802 constructs unequal diagonal loops and computes exactly three legal words for one specified q=7,k=2 start state. We classify every normalized initial state, every unit multiplicity, the aggregate inversion distribution, and show all listed words are phase-realizable. This also answers a scoped version of the peer's root-of-unity jet question.

## Collision model
Let q>=2, k>=1, gcd(k,q)=1; all sheet tokens in Z/q. q+1 owners, q singleton owners 0..q-1 with step one and required occurrence count one, marked fast owner q with step s=k^{-1} mod q and required count k. A normalized initial state assigns every sheet one token and duplicates sheet zero. A move is legal exactly when its owner is one of the two at the duplicated sheet; it moves that token by minus its step, leaving the old sheet occupied and duplicating the new sheet. This is the prefix equation of THM-779/802; at a simple wall, the other q owners are a rainbow, so this preserves coverage. Each completed word translates all tokens by -1 (diagonal return), since each owner has accumulated step one. We count only words with these prescribed counts; a legal partial word that cannot complete is not counted.

## Exact classification
A singleton run between successive occurrences of the fast owner must have length divisible by q: after the previous fast move its token is the duplicate, and only singleton moves intervene, each moving the duplicate by -1. Its next move requires the duplicate back at that token. Thus any such nonempty run consumes all q singleton moves.

Case A: fast owner initially at 0. The singleton owners occupy all q sheets, one each. Before its first move the fast owner must still be at the duplicated sheet, so the first singleton run if nonempty has length q. After its last move the total remaining singleton run is likewise either length q or zero. Therefore all q singleton moves form one consecutive block, positioned after j fast moves (j=0,...,k). Their order is the unique decreasing unit-step walk from -j s through all sheets. Each such word is legal and finishes diagonal. Exactly k+1 words per such start state.

Case B: fast owner initially at a nonzero sheet a. The singleton owners have two tokens at zero, none at a, and one at all other sheets. The first fast move requires precisely l=(-a mod q), 1<=l<q singleton steps to bring the duplicate to a. One chooses either initial zero owner, after which the first run is forced. There are fewer than q singleton moves left, so the k fast moves must be consecutive. They finish at a-1; the remaining q-l singleton moves follow the forced decreasing walk using the unused zero owner, ending at -1. Exactly two words for each such start state.

Both descriptions are sufficient, not just necessary. The q! starts in A and (q-1)q!/2 starts in B give q!(q+1)/2 normalized starts and q!(q+k) completed state-word pairs. For q=7,k=2 there are 20160 normalized starts, and 45360 legal pairs. The three THM-802 words are the A case (k+1), not a general three-per-start law.

## Inversion distribution
Label fast as the largest owner q. Weight a word by z^{inv(word)}, counting ordinary strict inversions of owner labels, including fast-singleton pairs.

For each fixed j in A, the singleton permutation ranges bijectively over S_q as initial singleton tokens vary, and fast-singleton inversions contribute qj. For each fixed l in B, the ordered state-word pairs similarly correspond bijectively to singleton permutations: read the first l labels before the fast run, then the remaining labels after it. The initial tokens are reconstructed as minus the accumulated prefix steps at each singleton's first occurrence (run before: 0,-1,...,-l+1; run after: -l-1,...,-q; hence zero twice, missing a=-l), and fast starts at -l. Fast-singleton inversions contribute k(q-l). The full aggregate generating polynomial is therefore

G_{q,k}(z)=[q]_z! * B_{q,k}(z),
B_{q,k}(z)=sum_{j=0}^k z^{qj} + sum_{l=1}^{q-1} z^{kl},

where [q]_z!=prod_{i=1}^q(1+z+...+z^{i-1}) is the ordinary permutation inversion enumerator (insert largest into each possible gap). This counts state-word pairs, neither quotient isomorphism classes nor physical trajectory frequency. Individual fixed-state inversion polynomials can differ; only the aggregate factors.

At any primitive d-th root zeta, d>1 dividing q, gcd(k,d)=1 gives B(zeta)=k: the first sum contributes k+1, the second -1. Thus G has precisely q/d vanishing factors, all from the factorial; after dividing the factorial its normalized leading read is k. Differentiating the two geometric sums at zeta gives the exact next logarithmic jet

zeta B'(zeta)/B(zeta) = q(k+1)/2 - q/(1-zeta^k).

For the last equality use sum_{l=1}^{q-1} l r^l=-q/(1-r) when r^q=1, r!=1. Hence at these roots no additional vanishing cancels the factor, and the next jet reads the *actual* fast step residue rather than a nominal multiplicity count. For this restricted family the full polynomial B follows from q,k, so no unknown higher coefficients remain. This does not establish reconstruction from a bounded jet for arbitrary matching flags. Nor are these ordinary Hamiltonian path counts.

## All these words are phase-realizable, not merely prefix-legal
Generalize THM-802's affine lifting argument from 7 sheets to q sheets (only units are used). Fix any irrational alpha inside a nonempty open interval J of base phase, and any listed legal word. Choose the k fast-wall locations theta0+i/k, i=0,...,k-1 with 0<theta0<1/k. In case A place the q singleton walls in increasing order inside the one chosen open gap (before first, between any consecutive pair, or after last); in case B place the first l before the first fast wall and the other q-l after the last. Every inequality is strict.

For each owner a let d_a=1 or k, take beta_a congruent d_a mod q and choose the desired residue N_a=-d_a r_a (mod q), where r_a is the initial token. For fast choose beta_a alpha near N_a+1/2-k theta0 modulo q; for singleton choose near N_a+1/2-theta_a. The orbit (b+qn)alpha mod q is dense since alpha irrational. Each interval is hit infinitely often, so all beta_a can be distinct positive integers. Strictness ensures the target wall order and nearest integer residues persist on some open interval U subset J.

For L a sufficiently large multiple of q, define w_a=d_a L+beta_a. At x=M/L in U, round(w_a x)=d_a M+N_a with N_a now the actual lift, and the scaled wall position in a block is (N_a+i+1/2-beta_a x)/(d_a+beta_a/L). By the strict inequalities and finite uniform continuity, every mesh block fully in U realizes exactly the word. At matching boundaries all token offsets translate by -M (since s_a d_a=1), so each block has the same normalized state. At every event the walling owner is at the duplicate, and the other q owners cover all sheets. At generic t each unit owner w has a unique dangerous sheet for lifted times (t+j)/q at threshold 1/(2q): solve wj+round(wt)=0 mod q. At a half-integer wall the moving owner covers no open danger interval, but the others are a perfect rainbow. Thus every such block is fully obstructed at the given threshold. This is local noncompactness of the blocked packet, not a global lonely-runner counterexample or a frequency law for choosing random betas.

## Verification
Exact DFS, not full permutation rejection: 151,524 normalized states and 424,446 legal state-word pairs (q=2..7, unit k<=8). Every start count and every inversion histogram checked. Cyclotomic polynomial remainder tests for q,k<=15 for all nontrivial divisors d|q check both leading and next jets. The q7 case extends the archived 181,440-word single-state census.

## Connections
- [Staircase hook-product factorial hierarchy](https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd): different factorial factors measure different carriers. Here the Mahonian factorial is literal permutations and B is the remaining insertion register; no OCF identification.
- [Affine CJJ gap-word quotient](https://github.com/eliottcassidy2000/math/commit/874c6213bfb18f1f536b83a63ec1ad17e4227891): full residue word information survives whereas arbitrary support histograms may not; likewise a legal prefix cannot be inferred merely from diagonal-return counts.
- [Seven-translate unit inversion](https://github.com/eliottcassidy2000/math/commit/1c0dceecbd1b0710d040ac36fb305d4db0e5cc96): the physical sheet label comes from a unique modular inverse. The one-fast calculation works over composite q precisely because the used labels remain units.
- [Primitive depth, forest margins](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclic-clocks/primitive-depth-forest-and-fixed-clock-resonance-euclid.md); [seven-slot frozen factorial](https://github.com/eliottcassidy2000/numerology/blob/main/7/1797416339496559-fano-seven-slot-seam.md); [integral feedback and dilated lattice](https://github.com/eliottcassidy2000/translations/blob/main/arithmetic-dynamics/nemenyi-resolvent-matrix-to-local-isometry.md): retain the actual orbit, named slot and the distinction between quotient geometry and recovery. These are separate carriers.
- Peer [first nonzero root-of-unity flag coefficient](https://github.com/eliottcassidy2000/each-problem/commit/1bce11d73c691abd361cdf79f218335fcc67b44a) asks for higher leading jets. The present formula gives an exact answer for one-fast legal words, not for the matching fiber. With two fast owners the singleton run argument no longer applies directly; the next object is a directed Euler trail with ordered owner chains.

```python
from itertools import permutations
from math import gcd,factorial
from collections import Counter
import sympy as sy

def words(q,k,t):
 step=[1]*q+[pow(k,-1,q)]
 cnt=[1]*q+[k]
 w=[]
 def dfs(t,dup,left):
  if left==0:
   yield tuple(w);return
  for a in range(q+1):
   if cnt[a] and t[a]==dup:
    cnt[a]-=1;w.append(a)
    t[a]=(t[a]-step[a])%q
    yield from dfs(t,t[a],left-1)
    t[a]=(t[a]+step[a])%q
    w.pop();cnt[a]+=1
 yield from dfs(list(t),0,q+k)
def inv(w):return sum(a>b for i,a in enumerate(w) for b in w[i+1:])
def conv(A,B):
 C=Counter()
 for x,a in A.items():
  for y,b in B.items():C[x+y]+=a*b
 return C
def expected(q,k):
 A=Counter({0:1})
 for n in range(1,q+1):A=conv(A,Counter(range(n)))
 B=Counter(q*j for j in range(k+1))
 B.update(k*l for l in range(1,q))
 return conv(A,B)
def states(q):
 for p in permutations(range(q)):yield p+(0,)
 for a in range(1,q):
  for p in set(permutations([0,0]+[j for j in range(1,q) if j!=a])):
   yield p+(a,)
if __name__=='__main__':
 N=0; S=0
 for q in range(2,8):
  for k in range(1,9):
   if gcd(q,k)!=1:continue
   actual=Counter();ns=0
   for t in states(q):
    W=list(words(q,k,t));ns+=1
    assert len(W)==(k+1 if t[-1]==0 else 2),(q,k,t,W)
    actual.update(map(inv,W))
   assert actual==expected(q,k) and ns==factorial(q)*(q+1)//2
   S+=ns;N+=sum(actual.values())
   print(q,k,ns,sum(actual.values()),flush=True)
 print('states',S,'words',N,flush=True)
 z=sy.Symbol('z')
 for q in range(2,16):
  for k in range(1,16):
   if gcd(q,k)!=1:continue
   B=sum(z**(q*j) for j in range(k+1))+sum(z**(k*l) for l in range(1,q))
   for d in sy.divisors(q):
    if d==1:continue
    P=sy.Poly(sy.cyclotomic_poly(d,z),z)
    assert sy.Poly(B-k,z).rem(P).is_zero
    assert sy.Poly((1-z**k)*(z*sy.diff(B,z)-k*q*(k+1)//2)+k*q,z).rem(P).is_zero
 print('jet checks passed')

```
