CREATE TABLE `options` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`hexValue` text NOT NULL,
	`count` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `name_index` ON `options` (`name`);--> statement-breakpoint
CREATE TABLE `votes` (
	`id` text PRIMARY KEY NOT NULL,
	`optionId` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `option_id_index` ON `votes` (`optionId`);