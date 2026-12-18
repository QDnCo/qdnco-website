"""Explore two public samples of Dubai property ads."""
import csv
from pathlib import Path
import streamlit as st

data = Path(__file__).with_name("ad_counts.csv")
with data.open(encoding="utf-8") as source:
    rows = list(csv.DictReader(source))

st.set_page_config(page_title="Dubai property ads | QDnCo")
st.caption("QDnCo  /  September 2026  /  Meta ad copy")
st.title("How often do Dubai property ads mention both a payment plan and handover?")
st.write("Switch the comparison group to see how the same 75 and 198 ads tell different stories.")
group = st.radio("Count ads with both details as a share of", ["All relevant ads", "Ads mentioning a payment plan"], horizontal=True)
key = "relevant_ads" if group == "All relevant ads" else "payment_plan_ads"
shares = []
for column, row in zip(st.columns(2), rows):
    both, base = int(row["plan_and_handover_ads"]), int(row[key])
    share = both / base
    shares.append(share)
    with column:
        st.metric(row["market"] + " sample", f"{share:.1%}")
        st.progress(share)
        st.write(f"{both} of {base} ads")
        st.caption(f"[Source CSV · {row['snapshot_date']}]({row['source']})")
st.info(f"The UAE sample is {(shares[1]-shares[0])*100:.1f} percentage points higher on this measure.")
st.subheader("Why does the gap change?")
st.write("Payment plans appeared in 379 of 521 India records and 403 of 984 UAE records. Restricting the base removes a larger share of the UAE sample.")
st.caption("Search terms, dates and advertisers differ. These figures describe wording in two snapshots. They cannot establish buyer preference, conversion rates or campaign performance.")
st.markdown("[Read QDnCo’s method and comparison](https://qdnco.com/data/india-dubai-buyer-acquisition-report.html#comparison)")
st.download_button("Download the aggregate counts", data.read_bytes(), "ad_counts.csv", "text/csv")
