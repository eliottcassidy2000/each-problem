# L214: the two residue minima at every rung

Source: [Plasma L214 proof, pinned](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/chains/L214_vr1_kill/_proof.md), K2(iv)–(v). The source verifies the minus-side per-residue minimum only for t=1,2,3. Here both minima are exact for every integer t>=1, including the minimum on the blocked plus side. This refutes the stated per-residue VR1 variant throughout the infinite family, not the class-minimum variant or Collatz.

Write a four-odd-step word (e0,e1,e2,e3), positive letters, sum E, with terminal 1, sign c and
rho=27+2^e0(9+3*2^e1+2^(e1+e2)); 81 v0=2^E-c rho.
In the signed minus class E=2t+8 consider the source's S_t=(2t+5,1,1,1). In plus class E=2t+35 consider W_t=(2t,1,8,26). Their start residues under negation agree modulo 2^(2t), but not modulo 2^(2t+1), as proved in K2. Both rho residues are 27 modulo 2^(2t).

**Reduction.** Any competitor in either marked residue satisfies rho=27 modulo 2^(2t), so e0>=2t: the bracket is odd, not merely nonzero. Put a=e0-2t,b=e1,c'=e2. Then rho=27+4^t A with A=2^a(9+3*2^b+2^(b+c')). In both classes the completion condition gives 4^t A == -27-256*4^t (mod 81), since 2^27=-1 (mod 81). Because 4^t=1 (mod 3), division gives A==41 (mod 81), independent of t. This is only a necessary congruence; candidates attain the minima via the source's explicit realized words.

**All small candidates.** For A<=608, 19*2^a<=608, hence a<=5. Also 2^(b+c')<=608 so b+c'<=9 (b,c'>=1). Enumerating this fixed tiny triangle gives exactly (a,b,c',A)=(0,1,8,527) and (5,1,1,608). Reproducible Python:
```python
hits=[]
for a in range(6):
    for b in range(1,9):
        for c in range(1,10-b):
            A=2**a*(9+3*2**b+2**(b+c))
            if A<=608 and A%81==41:
                hits.append((a,b,c,A))
assert sorted(hits)==[(0,1,8,527),(5,1,1,608)]
```
In the minus class a+b+c'<=7 (the last letter is positive), excluding 527; the unique candidate at 608 has last letter 1 and is S_t. In the plus class the smaller candidate 527 has last letter 26 and is W_t, which is blocked since 26<=27. No smaller rho exists in either marked residue. The unique minima differ by exactly 81*4^t, one complete CRT step; no alternative unblocked plus word can undercut it.

This is an extremal marked-residue comparison, not merely two examples. The proof's crucial compression is the exact 2-adic valuation of rho-27 and a fixed size cutoff after normalizing the first letter. The unmarked class-min form remains a separate question.
