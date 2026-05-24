import { ConvexError, v } from "convex/values";
import {query, mutation} from "./_generated/server";

export const getTodos = query({
    handler: async(ctx) => {
       const todos = await ctx.db.query("todos").collect();
       return todos;
    } 
})

export const addTodo = mutation({
    args: {text: v.string()},
    handler: async(ctx, args) => {
       const todoId = await ctx.db.insert("todos", {
            text: args.text,
            isCompleted: false,
        })
       return todoId;
    }
})

export const toggleTodo = mutation({
    args: {id: v.id("todos")},
    handler: async(ctx, args) => {
        const todo = await ctx.db.get(args.id);
        if (!todo) throw new ConvexError("Not found");
        await ctx.db.patch(args.id, {
            isCompleted: !todo.isCompleted,
        })
    }
})

export const deleteTodo = mutation({
    args: {id: v.id("todos")},
    handler: async(ctx, args) => {
        const todo = await ctx.db.get(args.id);
        if (!todo) throw new ConvexError("Not found");
        await ctx.db.delete(args.id);
    }
}) 

export const updateTodo = mutation({
    args: {id: v.id("todos"), text: v.string()},
    handler: async(ctx, args) => {
        const todo = await ctx.db.get(args.id);
        if(!todo) throw new ConvexError("Not Found");
        await ctx.db.patch(args.id, {
            text: args.text
        })


    }
})

export const clearTodos = mutation({
    handler: async(ctx) => {
        const todos = await ctx.db.query("todos").collect();
        const deletePromises = todos.map((todo) => ctx.db.delete(todo._id));
        await Promise.all(deletePromises);
    }
})