# Exact high-clearance lifts of the AP residue register

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40375 S31aw. For N>=3 and positive L divisible by N, S={L+1,...,L+N-1} has the same entire residue multiset modulo N as the tight AP. Every unit a/N still has clearance 1/N, but its actual maximum is (L+1)/(2L+N), attained only at t=1/(2L+N) and reflection. Thus the same cyclotomic marks allow clearance approaching 1/2.

Proof: A=L+1,B=L+N-1. Proposed t puts all phases between A/(A+B) and B/(A+B); h0=A/(A+B)>1/3. For any h>=h0 reflect to t∈[0,1/2]. Consecutive phases in [h,1-h] cannot wrap (wrap difference t-1 has magnitude >=1/2, while width <1/3). All speeds share integer part m>=0; At-m>=h, Bt-m<=1-h imply h<=(A-(B-A)m)/(A+B)<=h0. Equality forces m=0 and both ends tight. No global LRC result; this gives a sharp magnitude break with identical residues.
