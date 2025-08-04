import type { NextFunction, Request, Response } from "express";

// export const asyncHandler = (
// 	fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
// ) => (req,res,next) => {
//   Promise.resolve((req, res,next)).catch((error) => {

//   })
// }

// export const asyncHanler = async (callback: any, status: number) => {
// 	return new Promise((resolve, reject) => {
// 		try {
// 			callback();
// 		} catch (error: any) {
// 			res.status(404).send({ data: error.message });
// 		}
// 	});
// };

export const generateIdForArray = (arr: { id: string }[]) => {
	let id = arr.length;

	const isSuchIdExists = arr.map((item) => item.id).includes(id.toString());

	if (!isSuchIdExists) return id.toString();

	while (true) {
		id++;
		const isSuchIdExists = arr.map((item) => item.id).includes(id.toString());
		if (isSuchIdExists) continue;
		else break;
	}

	return id.toString();
};
