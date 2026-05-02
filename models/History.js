import mongoose from 'mongoose';

const HistorySchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'student'
    },
    bookId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'borrow'
    },
    borrowedAt: { type: Date, default: Date.now },
    dueDate: { 
        type: Date, 
        default: function() {
            return new Date(this.borrowedAt.getTime() + 7*24*60*60*1000);
        }
    }
});

// Export as default so you can import with `import History from ...`
const History = mongoose.model("borrow-history", HistorySchema);
export default History;
