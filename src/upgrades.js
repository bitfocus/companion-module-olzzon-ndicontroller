// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: removed the Source Active option, which never did anything
	(_context, { feedbacks }) => {
		for (const feedback of feedbacks) delete feedback.options.active
		return { updatedConfig: null, updatedActions: [], updatedFeedbacks: feedbacks }
	},
]
