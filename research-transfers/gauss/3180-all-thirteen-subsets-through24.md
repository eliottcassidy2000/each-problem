# Beyond the archived covering census: every 13-set in [1,24]
Source https://github.com/eliottcassidy2000/math/commit/98b851faba943a4fde3970986c7a14fa4ceaf3d2 (S108), which reported 5,118 covering primitive rows for (18,20] and 6,084 through 20.

Exact independent wider certificate: all C(24,13)=2,496,144 distinct positive integer thirteen-speed sets in [1,24] have clearance >=1/14, without a covering or primitive filter. Among them precisely two have maximum clearance exactly 1/14: {1,...,13} and {1,...,11,13,24}. This uses the endpoint/interior dual bank: 161 distinct good endpoint masks of size >=13, 239 interior masks, reduced to 42 and 50 maximal masks. All rational endpoint and midpoint tests use 14 min(r,d-r)>=d, r=vn mod d. There are no equality sites at interior midpoints because every threshold crossing was enumerated. Complete integer enumeration yields:
max 13: 1 subsets; 0 nonstrict failures; 1 strict failures
max 14: 13 subsets; 0 nonstrict failures; 0 strict failures
max 15: 91 subsets; 0 nonstrict failures; 0 strict failures
max 16: 455 subsets; 0 nonstrict failures; 0 strict failures
max 17: 1820 subsets; 0 nonstrict failures; 0 strict failures
max 18: 6188 subsets; 0 nonstrict failures; 0 strict failures
max 19: 18564 subsets; 0 nonstrict failures; 0 strict failures
max 20: 50388 subsets; 0 nonstrict failures; 0 strict failures
max 21: 125970 subsets; 0 nonstrict failures; 0 strict failures
max 22: 293930 subsets; 0 nonstrict failures; 0 strict failures
max 23: 646646 subsets; 0 nonstrict failures; 0 strict failures
max 24: 1352078 subsets; 0 nonstrict failures; 1 strict failures
Every 13-set is tested exactly once via bitmask succession. The two tight sets have a nonstrict witness and no strict witness, so their maxima, which are attained by compactness, equal the threshold. This extends the finite window rather than replacing the archived continuous/middle-band closure. The replay in the next transfer is independent of Lean compiler/native_decide trust. 
