export default {
  "name": "GMapReviewAI",
  "description": "Turns a local business's Google Maps reviews — and, optionally, its competitors' — into a weekly reputation digest: recurring themes, a prioritized fix list, competitor benchmarking, and draft replies to unanswered negative reviews.",
  "version": "1.0.0",
  "type": "template" as const,
  "author": {
    "name": "chandravijay Rai",
    "email": "chandravijayk42187@gmail.com"
  },
  "tags": ["research", "agentic", "growth", "local-business", "reputation-management"],
  "steps": [
    {
      "id": "gmap-review-ai",
      "type": "mandatory"as const,
       envKey: "FLOW_ENV_KEY"
    }
  ],
  "links": {
    "deploy": "",
    "github": ""
  }
};
