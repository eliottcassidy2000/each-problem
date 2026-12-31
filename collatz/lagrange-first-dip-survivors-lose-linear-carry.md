# Physical survival of a first Collatz coefficient dip costs linear normalized carry loss

Use [Plasma L6002, exact first-dip carry](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/models_computation/pair_trace/L6002_maximal_first_dip_carry/_proof.md) and the mechanical-word idea for the infinite bounded-defect boundary. Here is a **finite** obstruction. It does not require that the orbit be aperiodic.

For positive integer m use T(x)=x/2 for even x, (3x+1)/2 for odd x. Put α=log₂3. Let H be the first positive time with prefix slope 3^a/2^H<1, where a counts odd departures up to H. Suppose a>0. Let j_k be the zero-based position of odd step k, and

    J_k=floor((k−1)α),    B=Σ 3^(a−k)2^j_k,    β_a=Σ 3^(a−k)2^J_k.

**Theorem.** There is an effective absolute c>0 such that at every sufficiently large grade a, if T^H(m)≥m then

    #{k:j_k≠J_k} ≥ c a,       (β_a−B)/3^a ≥ c a/12.

In particular for every fixed δ, only finitely many actual starts survive a first dip with normalized loss at most δ, even over **all** grades. This is not a proof that every orbit has a coefficient dip, or that every dip is a descent.

## Proof

The last departure is even, H=floor(aα)+1 and j_k≤J_k (use the slope just before the kth odd). Hence β_a/3^a≤a/3; every displaced mark loses strictly more than 1/12 after normalization, by 2^J_k>3^(k−1)/2 and j_k≤J_k−1. Write d for the number displaced.

Use one fixed effective D≥1 such that for integers l≥1 and 0≤u≤l,

    |l log 2 − u log 3| ≥ c₀ l^(−D).

This is the fixed-number case of [Matveev's theorem on linear forms in logarithms](https://www.mathnet.ru/eng/im314) (nonzero by unique factorization; u=0 elementary). All subsequent constants may depend on this pair of bounds. The survivor inequality gives

    m ≤ (β_a/3^a)/(2^H/3^a−1) ≤ C a^(D+1)

using exp(x)−1≥x. One may instead assume this polynomial seed bound directly and draw the same displacement conclusion without asking for survival.

**Many small states.** At each undisplaced mark t=J_k=j_k the slope just before departure is 3^(k−1)/2^t in [1,2). The exact affine formula gives

    T^t(m) = (3^(k−1)/2^t) (m + Σ_(i<k) 2^j_i/3^i) ≤ 2(m+a/3).

Compare the length-H parity word to the greedy word with ones at J_k. They have Hamming distance at most 2d. The latter word has at most L+1 distinct length-L factors: its prefix weight at length b≤H−1 is ceil(b/α), whose increments are coded by a rotation with at most L+1 cuts on the phase circle, using consistent one-sided endpoints. We use only windows ending by H−1 (the last letter of the finite greedy word is special).

Set L=ceil((D+2)log₂ a), and choose 0<η<1/2 with

    (D+2) H₂(η) < 1/(D+1),

where H₂ is binary entropy in bits. Suppose d<η a/8. Discard the last L+1 possible positions and those windows having more than ηL discrepancies. At most 2d/η windows fail the latter test by counting each disagreement at most L times. Thus ≥a/2 undisplaced marked times remain for large a.

A length-L parity word fixes a unique residue mod 2^L: changing the lift at step j by 2^j changes the jth iterate by an odd number while preserving prior letters. At our marked times all positive states are smaller than 2^L for large a. The number K of distinct states at the retained times therefore satisfies

    K ≤ (L+1) Σ_(i≤ηL) binom(L,i) ≤ (L+1)2^(L H₂(η)) = o(a^(1/(D+1))).

**Repetitions cannot pay for the missing states.** For large a two equal retained states occur at distance O(K): group by state, sum the gaps between successive appearances within each group (≤KH), and divide by at least a/2−K gaps. The orbit is hence eventually periodic with minimal period p≤O(K). Before the cycle each state occurs at most once. On a cycle the slope over p steps is λ=3^u/2^p<1: the positive fixed point has strictly positive affine intercept since a positive cycle cannot be all even. The same logarithmic bound gives −log λ ≥ c₀ p^(−D). At retained appearances of any one cycle state the *global prefix slope* stays in [1,2), but from one return to the next it falls by at least a factor λ in the sense that the next slope is at most λ times the previous one. So each state occurs at most 1+(log 2)p^D/c₀ times among retained marks. This gives

    a/2 ≤ O(K^(D+1)) = o(a),

impossible. Take c=η/8.

## Finite physical check independent of the logarithmic constant

For a≤10000 and normalized loss ≤1/2, the only survivor is m=1, a=1. The maximum seed ceiling floor(β_a/(2^H−3^a)) is 5,624,777, below 2^23. So every grade ≥24 can be tested together. Enumerate the first 24 odd positions respecting the loss budget (the normalized partial sums only increase). They determine the first 23 parity bits and hence at most one candidate seed. This yields 755 prefixes, 119 distinct candidates in range, and no survivor of grade ≥24. Test shorter grades directly. All arithmetic below is integer arithmetic. The finite check illustrates the mechanism, not an effective threshold for the asymptotic theorem.

```python
def check(A,h):
 J=[0];P=1;beta=0;B=0
 for k in range(1,A+1):
  j=P.bit_length()-1
  if k<500:J.append(j)
  beta=3*beta+(1<<j)
  P*=3
  d=(1<<P.bit_length())-P
  B=max(B,beta//d)
 b=B.bit_length()
 m=b+1
 assert m<len(J) and m<=A
 count=0;long=0;surv=[];seen=set();top=(0,0)
 def go(k,prev,loss,word):
  nonlocal count,long,top
  if k>m:
   count+=1
   mod=1<<b; y=0
   for i in range(b-1,-1,-1):
    y=(2*y-1)*pow(3,-1,mod)%mod if word>>i&1 else 2*y%mod
   if y in seen or y>B:return
   seen.add(y)
   a=z=L=0;u=y;P=1
   while a<=A:
    if u%2:
     a+=1;L=3*L+(1<<(P.bit_length()-1))-(1<<z);P*=3
     if h*P<12*L:break
     u=3*u+1
    u//=2;z+=1
    top=max(top,(a,y))
    if 1<<z>P:
     if a>=m: long+=1
     if u>=y:surv.append((a,y,u))
     break
   return
  for j in range(J[k],prev,-1):
   L=3*loss+(1<<J[k])-(1<<j)
   if 12*L>h*3**k:break
   go(k+1,j,L,word|1<<j)
 go(1,-1,0,0)
 # using h/12; all grade a<m require shorter visits, enumerate
 short=[]
 def rec(k,j0,B,L,P):
  if k==m:return
  D=1<<(3*P).bit_length()
  for j in range(J[k],j0,-1):
   S=3*L+(1<<J[k])-(1<<j)
   if 12*S>h*3*P:break
   W=3*B+(1<<j)
   y=(-W*pow(3*P,-1,D))%D
   if (D-3*P)*y<=W:short.append((k,y))
   rec(k+1,j,W,S,P*3)
 rec(1,-1,0,0,1)
 print(A,h,B,b,count,len(seen),long,top,'long survivors',[x for x in surv if x[0]>=m],'short',sorted(short)[:20],len(short),flush=True)
check(10000,6)
```
