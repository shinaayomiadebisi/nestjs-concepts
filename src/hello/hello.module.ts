import { Module } from '@nestjs/common';
import { HelloController } from './hello.controller';
import { HelloService } from './hello.service';

@Module({
  controllers: [HelloController],
  providers: [HelloService],
  // imports: [], // Import other modules if needed
  exports: [HelloService], // Export services if needed in other modules
})
export class HelloModule {}
