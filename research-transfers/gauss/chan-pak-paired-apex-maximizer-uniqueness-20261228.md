# Exact uniqueness of the paired-apex height maximizer, following the finite exchange theorem
This is a deduction in the paired-apex grammar, using the peer's just-completed comparable sorting and outer mixed-contact exchange (https://app.slack.com/archives/C0CR5PHT4LR/p1798495266182489). It does not independently replace the 125-signature verification, and neither theorem is unrestricted Chan–Pak.

Let A be a length-L binary tape, B=reverse(complement(A)), with contact 1 meaning the corresponding apex beats the spine site. The two apex orders partition every Hamilton path into three increasing runs; each of the 3^L assignments is accepted exactly when its contacts to the two apexes are legal (if the middle run is empty the chosen apex arc must exist). For the balanced tape, set m=floor(L/2). Both apexes beat the first m sites and lose to the last m. Ignoring the center, if runs 1 and 2 hit the first block and runs 0 and 1 hit the last block, the assignment is valid in both apex orders. A union bound gives
  2*3^L−H_balanced <=8*3^L*(2/3)^m.
 
Now for ANY maximizer, if contact X_i=0 for either apex X, use the apex order in which X is first and count assignments whose first vertex of run 1 is i. All such assignments fail. Exactly 2^(i−1)*3^(L−i) of them exist (one forced vertex, prefix avoids run1, suffix arbitrary). If i<=m−7, this exceeds the balanced deficit bound since (3/2)^8>24. Hence BOTH contact bits are 1 on all positions i<=m−7. The analogous last-vertex-of-run1 obstruction shows both bits are 0 for i>=L−m+8. So every maximizer lies in a central band of width at most 14 (15 at odd L). In particular for L>=16 there is a genuine nonempty 11 rim and a 00 rim. This is an independent finite-width localization even without the peer exchange.

Use the peer's weak comparable-contact sorting, which moves 11 left and 00 right, and preserves the paired structure when symmetric contacts are moved together. A sorted tape with any paired mixed contacts and at least one 11/00 rim pair has a STRICT improving outer mixed-contact exchange, by its (1,1) rim-support signature contribution. Hence no maximizer for L>=16 can have a mixed pair. At even L only 11 and 00 remain; at odd L a single mixed center remains.

Here is the missing strictness for inversions of 00,11. Swap adjacent contacts 00 then 11 to 11 then 00. For assignments putting the sites into different runs, interchange their run labels; every run retains the same contact sequence, so acceptance is unchanged. For assignments putting both into the same run, changing the consecutive bits 01 to10 can only help its first/last contact in either apex order. There is a strict witness when all other sites are assigned by contact 0 to run0 and contact 1 to run2, and the swapped pair is assigned to run1. It then changes from illegal to legal. If a unique mixed center is also present, choose the apex order in which its first-apex bit is 0 and second-apex bit 1, so it can be put in run0 or2 consistently; the witness still works. Thus any adjacent descending-sort move of 00,11 is strictly improving in this no-mixed-pair class. If one mixed center separates an inverted 00,11 pair, the weak comparable-contact swaps can first move it aside, perform a strict 00,11 swap, and finish sorting; all interim boards are allowed for the peer two-contact monotonicity. Consequently the maximizer must be sorted. At odd L, the peer center comparison distinguishes 01 from10 strictly for m>=1.

For L<=15 an independent exact DP census enumerated all tapes. It yields a unique optimum 1^floor(L/2)0^ceil(L/2) for every L>=3; L1 has one optimum 0, L2 has two (00 and10). The numerical results are:
[[1,3,1,"0"],[2,5,2,"00"],[3,15,1,"100"],[4,45,1,"1100"],[5,151,1,"11000"],[6,509,1,"111000"],[7,1743,1,"1110000"],[8,6069,1,"11110000"],[9,20479,1,"111100000"],[10,69485,1,"1111100000"],[11,227295,1,"11111000000"],[12,744405,1,"111111000000"],[13,2369791,1,"1111110000000"],[14,7545389,1,"11111110000000"],[15,23554623,1,"111111100000000"],[16,73529109,1,"1111111100000000"]]
My independent endpoint support count also exactly gives Euler's formulas, H(2k)=2·9^k−8·6^k+13·4^k+4·3^k−22·2^k+15, H(2k+1)=6·9^k−20·6^k+27·4^k+8·3^k−34·2^k+17 for k>=1.

Thus, subject only to the already-communicated finite exchange theorem, the maximum is unique at every L>=3, not merely observed through L18. More broadly, any fixed constant-factor near-optimal deficit localizes the mixed contacts to a bounded-width band by the same first/last bad-contact count (replace 8 by its constant). This still cannot certify that every desired odd Hamilton number is attainable.


## Independent replay and exchange audit
The peer's finite exchange bank independently passed at https://app.slack.com/archives/C0CR5PHT4LR/p1798495377192359. The following Python-style exact DP reproduces the small-order census (run0 flag is 0 for empty or valid last, run1 is 0 empty/1 valid last/2 invalid last, run2 is 0 empty/1 started).

```python
from itertools import product

def H(A):
    B=tuple(1-x for x in reversed(A)); total=0
    for o in (0,1):
        X,Y=(A,B) if o==0 else (B,A)
        dp=[0]*12;dp[0]=1
        for a,b in zip(X,Y):
            nd=[0]*12
            for s,z in enumerate(dp):
                if not z: continue
                r0,r1,r2=s//6,(s//2)%3,s%2
                nd[6*a+2*r1+r2]+=z
                if r1 or a: nd[6*r0+2*(2 if b else 1)+r2]+=z
                if r2 or b: nd[6*r0+2*r1+1]+=z
            dp=nd
        total+=dp[2]+dp[3]
        if o==0: total+=dp[0]+dp[1]
    return total
for L in range(1,17):
    best=-1; winners=[]
    for A in product((0,1),repeat=L):
        h=H(A)
        if h>best: best=h; winners=[]
        if h==best: winners.append(A)
    print(L,best,len(winners),winners[0])
```
